"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { cn } from "@/lib/utils";

/**
 * Interactive Particles
 * Samples an image into thousands of GPU particles that scatter and flow
 * around the cursor via an off-screen "touch texture", with a GSAP intro
 * animation and simplex-noise displacement.
 */

const SIMPLEX_2D = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`;

const VERT = /* glsl */ `
precision highp float;

attribute float pindex;
attribute vec3 position;
attribute vec3 offset;
attribute vec2 uv;
attribute float angle;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

uniform float uTime;
uniform float uRandom;
uniform float uDepth;
uniform float uSize;
uniform float uOutline;
uniform float uPixelScale;
uniform vec2 uTextureSize;
uniform sampler2D uTexture;
uniform sampler2D uTouch;

varying vec2 vPUv;
varying vec2 vUv;

${SIMPLEX_2D}

float random(float n) {
  return fract(sin(n) * 43758.5453123);
}

void main() {
  vUv = uv;

  vec2 puv = offset.xy / uTextureSize;
  vPUv = puv;

  vec4 colA = texture2D(uTexture, puv);
  float grey = colA.r * 0.21 + colA.g * 0.71 + colA.b * 0.07;

  vec3 displaced = offset;
  displaced.xy += vec2(random(pindex) - 0.5, random(offset.x + pindex) - 0.5) * uRandom;
  float rndz = (random(pindex) + snoise(vec2(pindex * 0.1, uTime * 0.1)));
  displaced.z += rndz * (random(pindex) * 2.0 * uDepth);
  displaced.xy -= uTextureSize * 0.5;

  float t = texture2D(uTouch, puv).r;
  displaced.z += t * 20.0 * rndz;
  displaced.x += cos(angle) * t * 20.0 * rndz;
  displaced.y += sin(angle) * t * 20.0 * rndz;

  float n = snoise(vec2(uTime, pindex) * 0.5);
  float psize = uOutline > 0.5
    ? (1.15 + 0.35 * n) * uSize * uPixelScale
    : (n + 2.0) * max(grey, 0.2) * uSize;

  vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
  mvPosition.xyz += position * psize;
  vec4 finalPosition = projectionMatrix * mvPosition;

  gl_Position = finalPosition;
}
`;

const FRAG = /* glsl */ `
precision highp float;

uniform sampler2D uTexture;
uniform vec3 uColor;
uniform float uOutline;

varying vec2 vPUv;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  vec2 puv = vPUv;

  vec4 colA = texture2D(uTexture, puv);
  float grey = colA.r * 0.21 + colA.g * 0.71 + colA.b * 0.07;

  float radius = 0.5;
  float border = uOutline > 0.5 ? 0.36 : 0.45;
  float dist = radius - distance(uv, vec2(0.5));
  float t = smoothstep(0.0, border, dist);

  vec3 rgb = uOutline > 0.5
    ? mix(uColor, vec3(1.0), smoothstep(0.35, 0.95, grey))
    : vec3(grey) * uColor;
  float alpha = uOutline > 0.5
    ? t * smoothstep(0.08, 0.42, grey) * 0.95
    : t * (0.35 + 0.65 * grey);

  gl_FragColor = vec4(rgb, alpha);
}
`;

class TouchTexture {
  size = 64;
  maxAge = 120;
  radius: number;
  trail: { x: number; y: number; age: number; force: number }[] = [];
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  texture: THREE.Texture;

  constructor(radius: number) {
    this.radius = radius;
    this.canvas = document.createElement("canvas");
    this.canvas.width = this.canvas.height = this.size;
    this.ctx = this.canvas.getContext("2d")!;
    this.ctx.fillStyle = "black";
    this.ctx.fillRect(0, 0, this.size, this.size);
    this.texture = new THREE.Texture(this.canvas);
  }

  private easeOutSine(t: number, b: number, c: number, d: number) {
    return c * Math.sin((t / d) * (Math.PI / 2)) + b;
  }

  addTouch(x: number, y: number) {
    let force = 0;
    const last = this.trail[this.trail.length - 1];
    if (last) {
      const dx = last.x - x;
      const dy = last.y - y;
      force = Math.min((dx * dx + dy * dy) * 10000, 1);
    }
    this.trail.push({ x, y, age: 0, force });
  }

  update() {
    this.ctx.fillStyle = "black";
    this.ctx.fillRect(0, 0, this.size, this.size);

    for (let i = this.trail.length - 1; i >= 0; i--) {
      this.trail[i].age++;
      if (this.trail[i].age > this.maxAge) this.trail.splice(i, 1);
    }
    for (const point of this.trail) this.drawTouch(point);

    this.texture.needsUpdate = true;
  }

  private drawTouch(point: { x: number; y: number; age: number; force: number }) {
    const pos = { x: point.x * this.size, y: (1 - point.y) * this.size };
    let intensity: number;
    if (point.age < this.maxAge * 0.3) {
      intensity = this.easeOutSine(point.age / (this.maxAge * 0.3), 0, 1, 1);
    } else {
      intensity = this.easeOutSine(1 - (point.age - this.maxAge * 0.3) / (this.maxAge * 0.7), 0, 1, 1);
    }
    intensity *= point.force;

    const radius = this.size * this.radius * intensity;
    const grd = this.ctx.createRadialGradient(pos.x, pos.y, radius * 0.25, pos.x, pos.y, radius);
    grd.addColorStop(0, "rgba(255, 255, 255, 0.2)");
    grd.addColorStop(1, "rgba(0, 0, 0, 0.0)");
    this.ctx.beginPath();
    this.ctx.fillStyle = grd;
    this.ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
    this.ctx.fill();
  }
}

export interface InteractiveParticlesProps {
  src?: string;
  text?: string;
  outline?: boolean;
  halfCrop?: "none" | "top";
  allowUpload?: boolean;
  uploadLabel?: string;
  onUpload?: (file: File) => void;
  maxDimension?: number;
  className?: string;
  background?: string;
  color?: string;
  size?: number;
  randomness?: number;
  depth?: number;
  touchRadius?: number;
  threshold?: number;
}

export function InteractiveParticles({
  src,
  text,
  outline = false,
  halfCrop = "none",
  allowUpload = true,
  uploadLabel = "Upload image",
  onUpload,
  maxDimension = 480,
  className,
  background = "#000000",
  color = "#ffffff",
  size = 1.2,
  randomness = 1.8,
  depth = 3.0,
  touchRadius = 0.15,
  threshold = 34,
}: InteractiveParticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const objectUrlRef = useRef<string | null>(null);

  const [uploadedSrc, setUploadedSrc] = useState<string | null>(null);
  const effectiveSrc = uploadedSrc ?? src ?? null;

  const handleFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setUploadedSrc(url);
    onUpload?.(file);
  };

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let finalSrc = effectiveSrc;
    if (text) {
      const tempCanvas = document.createElement("canvas");
      const tempW = 1200;
      const tempH = halfCrop === "top" ? 66 : 300;
      tempCanvas.width = tempW;
      tempCanvas.height = tempH;
      const ctx = tempCanvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, tempW, tempH);

        const applyFont = (px: number) => {
          ctx.font = `700 ${px}px "Plus Jakarta Sans", Inter, system-ui, sans-serif`;
          if ("letterSpacing" in ctx) {
            (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${Math.round(px * 0.06)}px`;
          }
        };

        applyFont(100);
        const probeWidth = ctx.measureText(text).width || 1;
        const fontSize = Math.min(100 * ((tempW * 0.94) / probeWidth), halfCrop === "top" ? 210 : 160);
        applyFont(fontSize);

        ctx.textAlign = "center";
        ctx.textBaseline = halfCrop === "top" ? "alphabetic" : "middle";
        const metrics = ctx.measureText(text);
        const ascent = metrics.actualBoundingBoxAscent || fontSize * 0.72;
        const descent = metrics.actualBoundingBoxDescent || 0;
        const drawY = halfCrop === "top" ? tempH + (ascent - descent) / 2 : tempH / 2;

        if (outline) {
          ctx.strokeStyle = "white";
          ctx.lineJoin = "round";
          ctx.lineCap = "round";
          ctx.lineWidth = Math.max(7, Math.round(fontSize * 0.062));
          ctx.strokeText(text, tempW / 2, drawY);
        } else {
          ctx.fillStyle = "white";
          ctx.fillText(text, tempW / 2, drawY);
        }
        finalSrc = tempCanvas.toDataURL();
      }
    }

    if (!finalSrc) return;

    let disposed = false;
    const getSize = () => ({
      width: container.clientWidth || 1,
      height: container.clientHeight || 1,
    });
    let view = getSize();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, view.width / view.height, 1, 10000);
    camera.position.z = 300;

    // Safely probe WebGL availability so sandboxed/disabled-GPU browsers never throw or log red errors.
    // When WebGL is unavailable, render a lightweight interactive 2D Canvas dot-matrix particle fallback.
    const glProbe =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");

    if (!glProbe) {
      const ctx2d = canvas.getContext("2d");
      if (!ctx2d || !text) return;

      let w = container.clientWidth || 1;
      let h = container.clientHeight || 1;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      const offCtx = off.getContext("2d");
      if (!offCtx) return;

      type Dot = {
        ox: number;
        oy: number;
        x: number;
        y: number;
        vx: number;
        vy: number;
        r: number;
        phase: number;
        hue: string;
        baseAlpha: number;
      };
      let dots: Dot[] = [];

      const PALETTE = ["#FFFFFF", "#F8FAFC", "#F1F5F9", "#E2E8F0", "#FFFFFF", "#F8FAFC"];

      const buildDots = () => {
        w = container.clientWidth || 1;
        h = container.clientHeight || 1;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);

        off.width = w;
        off.height = h;
        offCtx.clearRect(0, 0, w, h);

        const applyFont = (px: number) => {
          offCtx.font = `700 ${px}px "Plus Jakarta Sans", Inter, system-ui, sans-serif`;
          if ("letterSpacing" in offCtx) {
            (offCtx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${Math.round(px * 0.06)}px`;
          }
        };

        applyFont(100);
        const probeW = offCtx.measureText(text).width || 1;
        const targetRatio = halfCrop === "top" ? 0.94 : 0.9;
        const rawFont = 100 * ((w * targetRatio) / probeW);
        const maxFont = halfCrop === "top" ? h * 2.1 : h * 0.74;
        const fontSize = Math.max(24, Math.min(rawFont, maxFont));
        applyFont(fontSize);

        offCtx.textAlign = "center";
        offCtx.textBaseline = halfCrop === "top" ? "alphabetic" : "middle";
        const metrics = offCtx.measureText(text);
        const ascent = metrics.actualBoundingBoxAscent || fontSize * 0.72;
        const descent = metrics.actualBoundingBoxDescent || 0;
        const drawY = halfCrop === "top" ? h + (ascent - descent) / 2 : h / 2;

        if (outline) {
          offCtx.lineJoin = "round";
          offCtx.lineCap = "round";
          offCtx.lineWidth = Math.max(2.0, Math.min(4.2, fontSize * 0.03));
          offCtx.strokeStyle = "#ffffff";
          offCtx.strokeText(text, w / 2, drawY);
        } else {
          offCtx.fillStyle = "#ffffff";
          offCtx.fillText(text, w / 2, drawY);
        }

        const img = offCtx.getImageData(0, 0, w, h).data;
        const step = outline ? 2 : 3;
        const alphaCutoff = outline ? 95 : 140;
        dots = [];
        for (let py = 0; py < h; py += step) {
          for (let px = 0; px < w; px += step) {
            const alphaVal = img[(py * w + px) * 4 + 3];
            if (alphaVal > alphaCutoff) {
              const t = px / Math.max(w, 1);
              const rand = Math.random();
              const hue =
                rand > 0.88
                  ? "#FFFFFF"
                  : PALETTE[Math.min(PALETTE.length - 1, Math.floor(t * 4.5 + rand * 0.8))];
              const baseR = outline ? (w < 640 ? 0.92 : 1.15) : w < 640 ? 0.85 : 1.0;
              dots.push({
                ox: px,
                oy: py,
                x: px,
                y: py,
                vx: 0,
                vy: 0,
                r: baseR + Math.random() * 0.25,
                phase: Math.random() * Math.PI * 2,
                hue,
                baseAlpha: outline ? 0.86 + Math.random() * 0.14 : 0.62 + Math.random() * 0.36,
              });
            }
          }
        }
      };

      buildDots();
      document.fonts?.ready.then(() => {
        if (!disposed) buildDots();
      });

      const pointer = { x: -9999, y: -9999, active: false };
      let raf2d: number | null = null;
      const startTime = performance.now();

      const onMove2d = (e: PointerEvent) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      };
      const onLeave2d = () => {
        pointer.active = false;
        pointer.x = -9999;
        pointer.y = -9999;
      };

      const render2d = (now: number) => {
        if (disposed) return;
        const time = (now - startTime) * 0.0018;
        ctx2d.clearRect(0, 0, w, h);

        // Subtle monochrome white ambient haze behind the wordmark
        const glowY = halfCrop === "top" ? h : h * 0.5;
        const bgGrad = ctx2d.createRadialGradient(
          w * 0.5,
          glowY,
          Math.min(w, h) * 0.08,
          w * 0.5,
          glowY,
          Math.max(w * 0.48, 220)
        );
        bgGrad.addColorStop(0, "rgba(255, 255, 255, 0.05)");
        bgGrad.addColorStop(0.55, "rgba(255, 255, 255, 0.015)");
        bgGrad.addColorStop(1, "rgba(6, 8, 15, 0)");
        ctx2d.fillStyle = bgGrad;
        ctx2d.fillRect(0, 0, w, h);

        // Cursor energy spotlight when hovering
        if (pointer.active) {
          const spotR = Math.max(95, w * 0.1);
          const spot = ctx2d.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, spotR);
          spot.addColorStop(0, "rgba(255, 255, 255, 0.14)");
          spot.addColorStop(0.45, "rgba(255, 255, 255, 0.04)");
          spot.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx2d.fillStyle = spot;
          ctx2d.beginPath();
          ctx2d.arc(pointer.x, pointer.y, spotR, 0, Math.PI * 2);
          ctx2d.fill();
        }

        const repelR = Math.max(72, w * 0.085);
        const repelR2 = repelR * repelR;

        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          // Subtle living wave shimmer
          const waveY = Math.sin(time + d.ox * 0.018 + d.phase * 0.2) * 0.85;
          const targetX = d.ox;
          const targetY = d.oy + waveY;

          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist2 = dx * dx + dy * dy;
          let heat = 0;

          if (pointer.active && dist2 < repelR2 && dist2 > 0.01) {
            const dist = Math.sqrt(dist2);
            const norm = (repelR - dist) / repelR;
            const force = norm * norm * 11.5;
            d.vx += (dx / dist) * force;
            d.vy += (dy / dist) * force;
            heat = norm;
          }

          d.vx += (targetX - d.x) * 0.07;
          d.vy += (targetY - d.y) * 0.07;
          d.vx *= 0.84;
          d.vy *= 0.84;
          d.x += d.vx;
          d.y += d.vy;

          const speed = Math.min(1, Math.hypot(d.vx, d.vy) * 0.14);
          const energy = Math.min(1, Math.max(heat, speed));
          const twinkle = 0.88 + 0.12 * Math.sin(time * 2.1 + d.phase);
          const radius = d.r * (1 + energy * 0.55);

          ctx2d.globalAlpha = Math.min(1, (d.baseAlpha + energy * 0.48) * twinkle);
          ctx2d.fillStyle = energy > 0.45 ? "#FFFFFF" : d.hue;
          ctx2d.beginPath();
          ctx2d.arc(d.x, d.y, radius, 0, Math.PI * 2);
          ctx2d.fill();
        }
        ctx2d.globalAlpha = 1;
        raf2d = window.requestAnimationFrame(render2d);
      };

      raf2d = window.requestAnimationFrame(render2d);
      const ro2d = new ResizeObserver(buildDots);
      ro2d.observe(container);
      canvas.addEventListener("pointermove", onMove2d, { passive: true });
      canvas.addEventListener("pointerleave", onLeave2d, { passive: true });

      return () => {
        disposed = true;
        if (raf2d !== null) window.cancelAnimationFrame(raf2d);
        ro2d.disconnect();
        canvas.removeEventListener("pointermove", onMove2d);
        canvas.removeEventListener("pointerleave", onLeave2d);
      };
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.1 : 1.35));
    renderer.setSize(view.width, view.height);
    renderer.setClearColor(0x000000, 0);

    let fovHeight = 2 * Math.tan((camera.fov * Math.PI) / 180 / 2) * camera.position.z;

    let lastTime = performance.now();
    let isInView = true;
    const container3D = new THREE.Object3D();
    scene.add(container3D);

    const raycaster = new THREE.Raycaster();
    const mouseNDC = new THREE.Vector2();
    let rect = canvas.getBoundingClientRect();

    let object3D: THREE.Mesh | null = null;
    let hitArea: THREE.Mesh | null = null;
    let touch: TouchTexture | null = null;
    let uniforms: Record<string, THREE.IUniform> | null = null;
    let imgWidth = 0;
    let imgHeight = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (!hitArea || !touch) return;
      mouseNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouseNDC, camera);
      const hits = raycaster.intersectObject(hitArea);
      if (hits.length > 0 && hits[0].uv) touch.addTouch(hits[0].uv.x, hits[0].uv.y);
    };
    canvas.addEventListener("pointermove", onPointerMove);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    loader.load(finalSrc, (texture) => {
      if (disposed) {
        texture.dispose();
        return;
      }
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;

      const image = texture.image as HTMLImageElement;

      const effectiveMaxDim = outline
        ? halfCrop === "top"
          ? Math.min(Math.max(maxDimension, 480), 600)
          : Math.min(Math.max(maxDimension, 360), 480)
        : window.innerWidth < 768
          ? Math.min(maxDimension, 180)
          : Math.min(maxDimension, 240);
      const longest = Math.max(image.width, image.height);
      const scaleDown = longest > effectiveMaxDim ? effectiveMaxDim / longest : 1;
      imgWidth = Math.max(1, Math.round(image.width * scaleDown));
      imgHeight = Math.max(1, Math.round(image.height * scaleDown));
      const numPoints = imgWidth * imgHeight;

      const readCanvas = document.createElement("canvas");
      readCanvas.width = imgWidth;
      readCanvas.height = imgHeight;
      const rctx = readCanvas.getContext("2d")!;
      rctx.scale(1, -1);
      rctx.drawImage(image, 0, 0, imgWidth, imgHeight * -1);
      const colors = Float32Array.from(rctx.getImageData(0, 0, imgWidth, imgHeight).data);

      let numVisible = 0;
      for (let i = 0; i < numPoints; i++) {
        if (colors[i * 4] > threshold) numVisible++;
      }

      uniforms = {
        uTime: { value: 0 },
        uRandom: { value: 1.0 },
        uDepth: { value: 2.0 },
        uSize: { value: 0.0 },
        uOutline: { value: outline ? 1.0 : 0.0 },
        uPixelScale: { value: outline ? fovHeight / Math.max(view.height, 1) : 1.0 },
        uTextureSize: { value: new THREE.Vector2(imgWidth, imgHeight) },
        uTexture: { value: texture },
        uTouch: { value: null },
        uColor: { value: new THREE.Color(color) },
      };

      const material = new THREE.RawShaderMaterial({
        uniforms,
        vertexShader: VERT,
        fragmentShader: FRAG,
        depthTest: false,
        transparent: true,
      });

      const geometry = new THREE.InstancedBufferGeometry();

      const positions = new THREE.BufferAttribute(new Float32Array(4 * 3), 3);
      positions.setXYZ(0, -0.5, 0.5, 0.0);
      positions.setXYZ(1, 0.5, 0.5, 0.0);
      positions.setXYZ(2, -0.5, -0.5, 0.0);
      positions.setXYZ(3, 0.5, -0.5, 0.0);
      geometry.setAttribute("position", positions);

      const uvs = new THREE.BufferAttribute(new Float32Array(4 * 2), 2);
      uvs.setXY(0, 0.0, 0.0);
      uvs.setXY(1, 1.0, 0.0);
      uvs.setXY(2, 0.0, 1.0);
      uvs.setXY(3, 1.0, 1.0);
      geometry.setAttribute("uv", uvs);

      geometry.setIndex(new THREE.BufferAttribute(new Uint16Array([0, 2, 1, 2, 3, 1]), 1));

      const indices = new Uint16Array(numVisible);
      const offsets = new Float32Array(numVisible * 3);
      const angles = new Float32Array(numVisible);
      for (let i = 0, j = 0; i < numPoints; i++) {
        if (colors[i * 4] <= threshold) continue;
        offsets[j * 3 + 0] = i % imgWidth;
        offsets[j * 3 + 1] = Math.floor(i / imgWidth);
        indices[j] = i;
        angles[j] = Math.random() * Math.PI;
        j++;
      }
      geometry.setAttribute("pindex", new THREE.InstancedBufferAttribute(indices, 1, false));
      geometry.setAttribute("offset", new THREE.InstancedBufferAttribute(offsets, 3, false));
      geometry.setAttribute("angle", new THREE.InstancedBufferAttribute(angles, 1, false));

      object3D = new THREE.Mesh(geometry, material);
      container3D.add(object3D);

      const hitGeo = new THREE.PlaneGeometry(imgWidth, imgHeight, 1, 1);
      const hitMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, depthTest: false });
      hitMat.visible = false;
      hitArea = new THREE.Mesh(hitGeo, hitMat);
      container3D.add(hitArea);

      touch = new TouchTexture(touchRadius);
      uniforms.uTouch.value = touch.texture;

      applyScale();

      gsap.fromTo(uniforms.uSize, { value: 0.5 }, { value: size, duration: 1.0 });
      gsap.to(uniforms.uRandom, { value: randomness, duration: 1.0 });
      gsap.fromTo(uniforms.uDepth, { value: 40.0 }, { value: depth, duration: 1.5 });
    });

    const applyScale = () => {
      if (uniforms && outline) {
        uniforms.uPixelScale.value = fovHeight / Math.max(view.height, 1);
      }
      if (!object3D || !hitArea || !imgHeight || !imgWidth) return;
      const fovWidth = fovHeight * camera.aspect;
      const scaleH = (fovHeight * (halfCrop === "top" ? 0.92 : 1)) / imgHeight;
      const scaleW = (fovWidth * 0.94) / imgWidth;
      const scale = Math.min(scaleH, scaleW);
      const yOffset = halfCrop === "top" ? -fovHeight / 2 + (imgHeight * scale) / 2 : 0;
      object3D.scale.set(scale, scale, 1);
      object3D.position.y = yOffset;
      hitArea.scale.set(scale, scale, 1);
      hitArea.position.y = yOffset;
    };

    const applySize = () => {
      view = getSize();
      camera.aspect = view.width / view.height;
      camera.updateProjectionMatrix();
      fovHeight = 2 * Math.tan((camera.fov * Math.PI) / 180 / 2) * camera.position.z;
      renderer.setSize(view.width, view.height);
      rect = canvas.getBoundingClientRect();
      applyScale();
    };
    const resizeObserver = new ResizeObserver(applySize);
    resizeObserver.observe(container);
    window.addEventListener("resize", applySize);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    renderer.setAnimationLoop(() => {
      if (!isInView || disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (touch) touch.update();
      if (uniforms) uniforms.uTime.value += delta;
      renderer.render(scene, camera);
    });

    return () => {
      disposed = true;
      renderer.setAnimationLoop(null);
      canvas.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", applySize);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      if (uniforms) gsap.killTweensOf([uniforms.uSize, uniforms.uRandom, uniforms.uDepth]);
      if (object3D) {
        object3D.geometry.dispose();
        (object3D.material as THREE.Material).dispose();
      }
      if (hitArea) {
        hitArea.geometry.dispose();
        (hitArea.material as THREE.Material).dispose();
      }
      if (touch) touch.texture.dispose();
      renderer.dispose();
    };
  }, [effectiveSrc, text, outline, halfCrop, color, size, randomness, depth, touchRadius, threshold, maxDimension]);

  return (
    <div
      ref={containerRef}
      className={cn("relative h-full w-full overflow-hidden", className)}
      style={{ background }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      {allowUpload && (
        <>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              handleFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="group absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-white/60 backdrop-blur-sm transition-all duration-200 hover:border-white/20 hover:bg-white/10 hover:text-white/90"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            {uploadLabel}
          </button>
        </>
      )}
    </div>
  );
}

export default InteractiveParticles;
