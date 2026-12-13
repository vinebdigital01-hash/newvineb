"use client";

/**
 * CircularGallery - A WebGL-powered interactive gallery.
 * Features:
 * - Immersive circular bending effect
 * - Smooth inertia-based scrolling
 * - Responsive WebGL rendering with OGL
 * - Rounded corners and custom typography
 */

import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform, Raycast, Vec2 } from 'ogl';
import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

type GL = Renderer['gl'];

function debounce<T extends (...args: any[]) => void>(func: T, wait: number) {
  let timeout: number;
  return function (this: any, ...args: Parameters<T>) {
    window.clearTimeout(timeout);
    timeout = window.setTimeout(() => func.apply(this, args), wait);
  };
}

function lerp(p1: number, p2: number, t: number): number {
  return p1 + (p2 - p1) * t;
}

function autoBind(instance: any): void {
  const proto = Object.getPrototypeOf(instance);
  Object.getOwnPropertyNames(proto).forEach(key => {
    if (key !== 'constructor' && typeof instance[key] === 'function') {
      instance[key] = instance[key].bind(instance);
    }
  });
}

function getFontSize(font: string): number {
  const match = font.match(/(\d+)px/);
  return match ? parseInt(match[1], 10) : 30;
}

function createTextTexture(
  gl: GL,
  text: string,
  font: string = 'bold 30px sans-serif',
  color: string = 'black'
): { texture: Texture; width: number; height: number } {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not get 2d context');
  context.font = font;
  const metrics = context.measureText(text);
  const textWidth = Math.ceil(metrics.width);
  const fontSize = getFontSize(font);
  const textHeight = Math.ceil(fontSize * 1.2);
  canvas.width = textWidth + 20;
  canvas.height = textHeight + 20;
  context.font = font;
  context.fillStyle = color;
  context.textBaseline = 'middle';
  context.textAlign = 'center';
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillText(text, canvas.width / 2, canvas.height / 2);
  const texture = new Texture(gl, { generateMipmaps: false });
  texture.image = canvas;
  return { texture, width: canvas.width, height: canvas.height };
}

interface TitleProps {
  gl: GL;
  plane: Mesh;
  renderer: Renderer;
  text: string;
  textColor?: string;
  font?: string;
}

class Title {
  gl: GL;
  plane: Mesh;
  renderer: Renderer;
  text: string;
  textColor: string;
  font: string;
  mesh!: Mesh;

  constructor({ gl, plane, renderer, text, textColor = '#545050', font = '30px sans-serif' }: TitleProps) {
    autoBind(this);
    this.gl = gl;
    this.plane = plane;
    this.renderer = renderer;
    this.text = text;
    this.textColor = textColor;
    this.font = font;
    this.createMesh();
  }

  createMesh() {
    const { texture, width, height } = createTextTexture(this.gl, this.text, this.font, this.textColor);
    const geometry = new Plane(this.gl);
    const program = new Program(this.gl, {
      vertex: `
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform sampler2D tMap;
        varying vec2 vUv;
        void main() {
          vec4 color = texture2D(tMap, vUv);
          if (color.a < 0.1) discard;
          gl_FragColor = color;
        }
      `,
      uniforms: { tMap: { value: texture } },
      transparent: true
    });
    this.mesh = new Mesh(this.gl, { geometry, program });
    const aspect = width / height;
    const textHeightScaled = this.plane.scale.y * 0.15;
    const textWidthScaled = textHeightScaled * aspect;
    this.mesh.scale.set(textWidthScaled, textHeightScaled, 1);
    this.mesh.position.y = -this.plane.scale.y * 0.5 - textHeightScaled * 0.5 - 0.05;
    this.mesh.setParent(this.plane);
  }
}

interface ScreenSize {
  width: number;
  height: number;
}

interface Viewport {
  width: number;
  height: number;
}

interface MediaProps {
  geometry: Plane;
  gl: GL;
  image: string;
  index: number;
  length: number;
  renderer: Renderer;
  scene: Transform;
  screen: ScreenSize;
  text: string;
  viewport: Viewport;
  bend: number;
  textColor: string;
  borderRadius?: number;
  font?: string;
  link?: string;
  onTextureReady?: () => void;
}

class Media {
  extra: number = 0;
  geometry: Plane;
  gl: GL;
  image: string;
  index: number;
  length: number;
  renderer: Renderer;
  scene: Transform;
  screen: ScreenSize;
  text: string;
  viewport: Viewport;
  bend: number;
  textColor: string;
  borderRadius: number;
  font?: string;
  link?: string;
  onTextureReady?: () => void;
  program!: Program;
  plane!: Mesh;
  title!: Title;
  scale!: number;
  padding!: number;
  width!: number;
  widthTotal!: number;
  x!: number;
  speed: number = 0;
  isBefore: boolean = false;
  isAfter: boolean = false;

  constructor({
    geometry,
    gl,
    image,
    index,
    length,
    renderer,
    scene,
    screen,
    text,
    viewport,
    bend,
    textColor,
    borderRadius = 0,
    font,
    link,
    onTextureReady
  }: MediaProps) {
    this.geometry = geometry;
    this.gl = gl;
    this.image = image;
    this.index = index;
    this.length = length;
    this.renderer = renderer;
    this.scene = scene;
    this.screen = screen;
    this.text = text;
    this.viewport = viewport;
    this.bend = bend;
    this.textColor = textColor;
    this.borderRadius = borderRadius;
    this.font = font;
    this.link = link;
    this.onTextureReady = onTextureReady;
    this.createShader();
    this.createMesh();
    this.createTitle();
    this.onResize();
  }

  createShader() {
    const texture = new Texture(this.gl, {
      generateMipmaps: true
    });
    this.program = new Program(this.gl, {
      depthTest: false,
      depthWrite: false,
      vertex: `
        precision highp float;
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        uniform float uTime;
        uniform float uSpeed;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          p.z = (sin(p.x * 4.0 + uTime) * 1.2 + cos(p.y * 2.0 + uTime) * 1.2) * min(abs(uSpeed) * 0.45, 0.35);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform vec2 uImageSizes;
        uniform vec2 uPlaneSizes;
        uniform sampler2D tMap;
        uniform float uBorderRadius;
        varying vec2 vUv;
        
        float roundedBoxSDF(vec2 p, vec2 b, float r) {
          vec2 d = abs(p) - b;
          return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - r;
        }
        
        void main() {
          vec2 ratio = vec2(
            min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
            min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
          );
          vec2 uv = vec2(
            vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
          );
          vec4 color = texture2D(tMap, uv);
          
          float d = roundedBoxSDF(vUv - 0.5, vec2(0.5 - uBorderRadius), uBorderRadius);
          
          // Smooth antialiasing for edges
          float edgeSmooth = 0.002;
          float alpha = 1.0 - smoothstep(-edgeSmooth, edgeSmooth, d);
          
          gl_FragColor = vec4(color.rgb, alpha);
        }
      `,
      uniforms: {
        tMap: { value: texture },
        uPlaneSizes: { value: [0, 0] },
        uImageSizes: { value: [0, 0] },
        uSpeed: { value: 0 },
        uTime: { value: 100 * Math.random() },
        uBorderRadius: { value: this.borderRadius }
      },
      transparent: true
    });
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = this.image;
    img.onload = () => {
      texture.image = img;
      this.program.uniforms.uImageSizes.value = [img.naturalWidth, img.naturalHeight];
      this.onTextureReady?.();
    };
  }

  createMesh() {
    this.plane = new Mesh(this.gl, {
      geometry: this.geometry,
      program: this.program
    });
    this.plane.setParent(this.scene);
  }

  createTitle() {
    this.title = new Title({
      gl: this.gl,
      plane: this.plane,
      renderer: this.renderer,
      text: this.text,
      textColor: this.textColor,
      font: this.font
    });
  }

  update(scroll: { current: number; last: number }, direction: 'right' | 'left') {
    this.plane.position.x = this.x - scroll.current - this.extra;
    const x = this.plane.position.x;
    const H = this.viewport.width / 2;
    
    const isMobile = this.screen.width < 768;
    const currentBend = isMobile ? (this.bend === 0 ? 0 : this.bend * 0.52) : this.bend;

    if (currentBend === 0) {
      this.plane.position.y = 0;
      this.plane.rotation.z = 0;
    } else {
      const B_abs = Math.abs(currentBend);
      const R = (H * H + B_abs * B_abs) / (2 * B_abs);
      const effectiveX = Math.min(Math.abs(x), H);
      const arc = R - Math.sqrt(R * R - effectiveX * effectiveX);
      // Lift the arc peak slightly so curved cards & titles stay symmetrically framed without dead space below
      const arcLift = this.viewport.height * (isMobile ? 0.085 : 0.12);
      if (currentBend > 0) {
        this.plane.position.y = arcLift - arc;
        this.plane.rotation.z = -Math.sign(x) * Math.asin(effectiveX / R);
      } else {
        this.plane.position.y = arc - arcLift;
        this.plane.rotation.z = Math.sign(x) * Math.asin(effectiveX / R);
      }
    }
    this.speed = scroll.current - scroll.last;
    this.program.uniforms.uTime.value += 0.04;
    this.program.uniforms.uSpeed.value = this.speed;

    const planeOffset = this.plane.scale.x / 2;
    const viewportOffset = this.viewport.width / 2;
    this.isBefore = this.plane.position.x + planeOffset < -viewportOffset;
    this.isAfter = this.plane.position.x - planeOffset > viewportOffset;
    if (direction === 'right' && this.isBefore) {
      this.extra -= this.widthTotal;
      this.isBefore = this.isAfter = false;
    }
    if (direction === 'left' && this.isAfter) {
      this.extra += this.widthTotal;
      this.isBefore = this.isAfter = false;
    }
  }

  onResize({ screen, viewport }: { screen?: ScreenSize; viewport?: Viewport } = {}) {
    if (screen) this.screen = screen;
    if (viewport) {
      this.viewport = viewport;
      if (this.plane.program.uniforms.uViewportSizes) {
        this.plane.program.uniforms.uViewportSizes.value = [this.viewport.width, this.viewport.height];
      }
    }
    const isMobile = this.screen.width < 768;
    const isTablet = this.screen.width >= 768 && this.screen.width < 1024;

    this.scale = this.screen.height / 1500;
    let targetWidth = 700 * this.scale;
    let targetHeight = 900 * this.scale;

    if (isMobile) {
      targetWidth = Math.min(182, this.screen.width * 0.45);
      targetHeight = Math.min(targetWidth * 1.22, this.screen.height * 0.56);
      this.padding = 0.55;
    } else if (isTablet) {
      targetWidth = Math.min(240, this.screen.width * 0.32);
      targetHeight = Math.min(targetWidth * 1.25, this.screen.height * 0.54);
      this.padding = 1.1;
    } else {
      targetWidth = Math.min(320, this.screen.height * 0.48);
      targetHeight = targetWidth * 1.26;
      this.padding = 1.8;
    }

    this.plane.scale.y = (this.viewport.height * targetHeight) / this.screen.height;
    this.plane.scale.x = (this.viewport.width * targetWidth) / this.screen.width;
    this.plane.program.uniforms.uPlaneSizes.value = [this.plane.scale.x, this.plane.scale.y];
    
    this.width = this.plane.scale.x + this.padding;
    this.widthTotal = this.width * this.length;
    this.x = this.width * this.index;
  }
}

interface AppConfig {
  items?: { image: string; text: string; link?: string }[];
  bend?: number;
  textColor?: string;
  borderRadius?: number;
  font?: string;
  scrollSpeed?: number;
  scrollEase?: number;
  router?: any;
}

class AppCore {
  container: HTMLElement;
  scrollSpeed: number;
  scroll: {
    ease: number;
    current: number;
    target: number;
    last: number;
    position?: number;
  };
  onCheckDebounce: (...args: any[]) => void;
  renderer!: Renderer;
  gl!: GL;
  camera!: Camera;
  scene!: Transform;
  planeGeometry!: Plane;
  medias: Media[] = [];
  mediasImages: { image: string; text: string; link?: string }[] = [];
  screen!: { width: number; height: number };
  viewport!: { width: number; height: number };
  raf: number = 0;
  boundOnResize!: () => void;
  boundOnWheel!: (e: Event) => void;
  boundOnTouchDown!: (e: MouseEvent | TouchEvent) => void;
  boundOnTouchMove!: (e: MouseEvent | TouchEvent) => void;
  boundOnTouchUp!: (e: MouseEvent | TouchEvent) => void;
  isDown: boolean = false;
  start: number = 0;
  startY: number = 0;
  raycast!: Raycast;
  mouse!: Vec2;
  router: any;
  observer!: IntersectionObserver;
  isVisible: boolean = true;
  needsRender: number = 2;
  dragOffset: number = 0;

  constructor(
    container: HTMLElement,
    {
      items,
      bend = 1,
      textColor = '#ffffff',
      borderRadius = 0,
      font = 'bold 30px Figtree',
      scrollSpeed = 2,
      scrollEase = 0.05,
      router
    }: AppConfig
  ) {
    this.container = container;
    this.scrollSpeed = scrollSpeed;
    this.scroll = { ease: scrollEase, current: 0, target: 0, last: 0 };
    this.onCheckDebounce = debounce(this.onCheck.bind(this), 200);
    this.router = router;
    this.createRenderer();
    this.createCamera();
    this.createScene();
    this.onResize();
    this.createGeometry();
    this.createMedias(items, bend, textColor, borderRadius, font);
    this.setupObserver();
    this.update();
    this.addEventListeners();
  }

  markDirty(frames = 2) {
    this.needsRender = Math.max(this.needsRender, frames);
    if (this.isVisible && !this.raf) {
      this.raf = window.requestAnimationFrame(this.update.bind(this));
    }
  }

  setScrollTarget(value: number) {
    this.scroll.target = value + this.dragOffset;
    this.markDirty(4);
  }

  setupObserver() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const wasVisible = this.isVisible;
          this.isVisible = entry.isIntersecting;
          if (this.isVisible && !wasVisible) {
            this.markDirty(2);
          }
        });
      },
      { threshold: 0 }
    );
    this.observer.observe(this.container);
  }

  createRenderer() {
    this.renderer = new Renderer({
      alpha: true,
      antialias: false,
      dpr: Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.5)
    });
    this.gl = this.renderer.gl;
    this.gl.clearColor(0, 0, 0, 0);
    this.container.appendChild(this.renderer.gl.canvas as HTMLCanvasElement);
    this.raycast = new Raycast();
    this.mouse = new Vec2();
  }

  createCamera() {
    this.camera = new Camera(this.gl);
    this.camera.fov = 45;
    this.camera.position.z = 20;
  }

  createScene() {
    this.scene = new Transform();
  }

  createGeometry() {
    this.planeGeometry = new Plane(this.gl, {
      heightSegments: 10,
      widthSegments: 20
    });
  }

  createMedias(
    items: { image: string; text: string; link?: string }[] | undefined,
    bend: number = 1,
    textColor: string,
    borderRadius: number,
    font: string
  ) {
    const defaultItems = [
      { image: '/images/services/website-development-card.jpg', text: 'Website Development', link: '/start/website-development' },
      { image: '/images/services/local-seo-google-maps-card.jpg', text: 'SEO & Google Maps', link: '/start/google-business-profile' },
      { image: '/images/services/ecommerce-storefront.jpg', text: 'E-Commerce & Shopify', link: '/start/shopify-ecommerce' },
      { image: '/images/services/custom-crm-whatsapp-card.jpg', text: 'Custom CRM & WhatsApp', link: '/start/crm-development' },
      { image: '/images/services/performance-marketing-card.jpg', text: 'Meta & Google Ads', link: '/start/performance-marketing' },
      { image: '/images/services/system-design.jpg', text: 'System Design', link: '/start/custom-web-apps' },
    ];
    const galleryItems = items && items.length ? items : defaultItems;
    this.mediasImages = galleryItems.concat(galleryItems);
    this.medias = this.mediasImages.map((data, index) => {
      return new Media({
        geometry: this.planeGeometry,
        gl: this.gl,
        image: data.image,
        index,
        length: this.mediasImages.length,
        renderer: this.renderer,
        scene: this.scene,
        screen: this.screen,
        text: data.text,
        viewport: this.viewport,
        bend,
        textColor,
        borderRadius,
        font,
        link: data.link,
        onTextureReady: () => this.markDirty(2)
      });
    });
  }

  onTouchDown(e: MouseEvent | TouchEvent) {
    this.isDown = true;
    this.scroll.position = this.scroll.current;
    this.start = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
    this.startY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
  }

  onTouchMove(e: MouseEvent | TouchEvent) {
    if (!this.isDown) {
      if (!this.raycast || !('clientX' in e)) return;
      const x = (e as MouseEvent).clientX;
      const y = (e as MouseEvent).clientY;
      const rect = this.container.getBoundingClientRect();
      this.mouse.set(
        2.0 * ((x - rect.left) / rect.width) - 1.0,
        2.0 * (1.0 - (y - rect.top) / rect.height) - 1.0
      );
      this.raycast.castMouse(this.camera, this.mouse);
      const meshes = this.medias.map(m => m.plane);
      const hits = this.raycast.intersectBounds(meshes);
      this.container.style.cursor = hits.length > 0 ? 'pointer' : '';
      return;
    }

    const x = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
    const y = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
    const dx = this.start - x;
    const dy = this.startY - y;
    // Allow responsive horizontal swipe without blocking vertical scroll
    if (Math.abs(dx) > Math.abs(dy) * 1.1) {
      const distance = dx * (this.scrollSpeed * 0.025);
      const nextTarget = (this.scroll.position ?? this.scroll.current) + distance;
      this.dragOffset += nextTarget - this.scroll.target;
      this.scroll.target = nextTarget;
      this.markDirty(4);
    }
  }

  onTouchUp(e: MouseEvent | TouchEvent) {
    if (!this.isDown) return;
    this.isDown = false;
    this.onCheck();

    const x = 'changedTouches' in e ? e.changedTouches[0].clientX : (e as MouseEvent).clientX;
    const y = 'changedTouches' in e ? e.changedTouches[0].clientY : (e as MouseEvent).clientY;

    if (Math.abs(x - this.start) < 10 && Math.abs(y - this.startY) < 10) {
      this.onClick(x, y);
    }
  }

  onClick(x: number, y: number) {
    if (!this.raycast || !this.router) return;
    const rect = this.container.getBoundingClientRect();
    this.mouse.set(
      2.0 * ((x - rect.left) / rect.width) - 1.0,
      2.0 * (1.0 - (y - rect.top) / rect.height) - 1.0
    );
    this.raycast.castMouse(this.camera, this.mouse);
    const meshes = this.medias.map(m => m.plane);
    const hits = this.raycast.intersectBounds(meshes);
    if (hits.length > 0) {
      const hitMesh = hits[0];
      const media = this.medias.find(m => m.plane === hitMesh);
      if (media && media.link) {
        this.router.push(media.link);
      }
    }
  }

  onWheel(e: Event) {
    // Disabled native wheel to prevent conflict with ScrollTrigger
  }

  onCheck() {
    if (!this.medias || !this.medias[0]) return;
    const width = this.medias[0].width;
    const itemIndex = Math.round(Math.abs(this.scroll.target) / width);
    const item = width * itemIndex;
    this.scroll.target = this.scroll.target < 0 ? -item : item;
  }

  onResize() {
    this.screen = {
      width: this.container.clientWidth,
      height: this.container.clientHeight
    };
    this.renderer.setSize(this.screen.width, this.screen.height);
    this.camera.perspective({
      aspect: this.screen.width / this.screen.height
    });
    const fov = (this.camera.fov * Math.PI) / 180;
    const height = 2 * Math.tan(fov / 2) * this.camera.position.z;
    const width = height * this.camera.aspect;
    this.viewport = { width, height };
    if (this.medias) {
      this.medias.forEach(media => media.onResize({ screen: this.screen, viewport: this.viewport }));
    }
    this.markDirty(2);
  }

  update() {
    if (!this.isVisible) {
      this.raf = 0;
      return;
    }

    const diff = Math.abs(this.scroll.target - this.scroll.current);
    const moving = diff > 0.0008;

    if (moving || this.needsRender > 0 || this.isDown) {
      this.scroll.current = moving
        ? lerp(this.scroll.current, this.scroll.target, this.scroll.ease)
        : this.scroll.target;
      const direction = this.scroll.current > this.scroll.last ? 'right' : 'left';
      if (this.medias) {
        this.medias.forEach(media => media.update(this.scroll, direction));
      }
      this.renderer.render({ scene: this.scene, camera: this.camera });
      this.scroll.last = this.scroll.current;
      if (this.needsRender > 0) this.needsRender--;
      this.raf = window.requestAnimationFrame(this.update.bind(this));
    } else {
      this.raf = 0;
    }
  }

  addEventListeners() {
    this.boundOnResize = this.onResize.bind(this);
    this.boundOnWheel = this.onWheel.bind(this);
    this.boundOnTouchDown = this.onTouchDown.bind(this);
    this.boundOnTouchMove = this.onTouchMove.bind(this);
    this.boundOnTouchUp = this.onTouchUp.bind(this);
    window.addEventListener('resize', this.boundOnResize);
    this.container.addEventListener('mousedown', this.boundOnTouchDown);
    this.container.addEventListener('mousemove', this.boundOnTouchMove);
    window.addEventListener('mouseup', this.boundOnTouchUp);
    this.container.addEventListener('touchstart', this.boundOnTouchDown, { passive: true });
    this.container.addEventListener('touchmove', this.boundOnTouchMove, { passive: true });
    window.addEventListener('touchend', this.boundOnTouchUp);
  }

  destroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
    window.cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.boundOnResize);
    this.container.removeEventListener('mousedown', this.boundOnTouchDown);
    this.container.removeEventListener('mousemove', this.boundOnTouchMove);
    window.removeEventListener('mouseup', this.boundOnTouchUp);
    this.container.removeEventListener('touchstart', this.boundOnTouchDown);
    this.container.removeEventListener('touchmove', this.boundOnTouchMove);
    window.removeEventListener('touchend', this.boundOnTouchUp);
    if (this.renderer && this.renderer.gl && this.renderer.gl.canvas.parentNode) {
      this.renderer.gl.canvas.parentNode.removeChild(this.renderer.gl.canvas as HTMLCanvasElement);
    }
  }
}

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface CircularGalleryProps {
  /** Array of items to display in the gallery */
  items?: { image: string; text: string; link?: string }[];
  /** Bending intensity of the circular layout (higher = more curved) */
  bend?: number;
  /** Color of the text labels */
  textColor?: string;
  /** Border radius of the images (0 to 0.5) */
  borderRadius?: number;
  /** CSS font string for the labels */
  font?: string;
  /** Scroll sensitivity */
  scrollSpeed?: number;
  /** Scroll inertia (0 to 1) */
  scrollEase?: number;
  /** Additional container classes */
  className?: string;
}

/**
 * A WebGL-powered circular gallery component.
 */
export function CircularGallery({
  items,
  bend = 3,
  textColor = '#ffffff',
  borderRadius = 0.05,
  font = 'bold 30px sans-serif',
  scrollSpeed = 2,
  scrollEase = 0.05,
  className = ""
}: CircularGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.registerPlugin(ScrollTrigger);
    
    const app = new AppCore(containerRef.current, {
      items,
      bend,
      textColor,
      borderRadius,
      font,
      scrollSpeed,
      scrollEase,
      router
    });
    
    // Disable native wheel so we don't double-scroll on desktop
    window.removeEventListener('wheel', app.boundOnWheel);

    const mm = gsap.matchMedia();
    const el = containerRef.current;

    const updateProgress = (self: ScrollTrigger) => {
      if (app.medias && app.medias[0]) {
        const itemWidth = app.medias[0].width;
        const originalLength = app.mediasImages.length / 2;
        const maxScroll = itemWidth * originalLength;
        app.setScrollTarget(self.progress * maxScroll);
      }
    };

    // Mobile & Tablet (<1024px): Pin cleanly in view with shorter scroll distance so user sees every service card stop & rotate
    mm.add("(max-width: 1023px)", () => {
      const st = ScrollTrigger.create({
        trigger: el.closest('.service-splide-container') || el,
        pin: true,
        anticipatePin: 1,
        fastScrollEnd: true,
        start: "center 52%",
        end: "+=900",
        scrub: 0.25,
        invalidateOnRefresh: true,
        refreshPriority: 1,
        onUpdate: updateProgress,
      });
      return () => st.kill();
    });

    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: el.closest('.service-splide-container') || el,
        pin: true,
        anticipatePin: 1,
        start: "center center",
        end: "+=1500",
        scrub: 0.25,
        invalidateOnRefresh: true,
        refreshPriority: 1,
        onUpdate: updateProgress,
      });
      return () => st.kill();
    });

    return () => {
      mm.revert();
      app.destroy();
    };
  }, [items, bend, textColor, borderRadius, font, scrollSpeed, scrollEase]);

  return (
    <div className={`relative w-full h-full ${className}`}>
      <div 
        className="w-full h-full overflow-hidden cursor-grab active:cursor-grabbing" 
        ref={containerRef} 
      />
    </div>
  );
}

export default CircularGallery;
