"use client";

import { useEffect, useRef, useState } from "react";

const WORDMARK_TEXT = "VINE B DIGITAL";
const FALLBACK_FONT_FAMILY = '"Unbounded", "Plus Jakarta Sans", Inter, system-ui, sans-serif';

function resolveWordmarkFontFamily(): string {
  if (typeof window === "undefined") return FALLBACK_FONT_FAMILY;
  const fromVar = getComputedStyle(document.documentElement)
    .getPropertyValue("--font-unbounded")
    .trim();
  return fromVar
    ? `${fromVar}, "Plus Jakarta Sans", Inter, system-ui, sans-serif`
    : FALLBACK_FONT_FAMILY;
}

const WHEEL_DEADZONE = 65;
const WHEEL_FULL_PULL = 220;
const TOUCH_DEADZONE = 24;
const TOUCH_FULL_PULL = 80;
const BOTTOM_DWELL_MS = 280;

type BorderDot = {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  baseAlpha: number;
  tint: string;
  sparkleSeed: number;
};

const WHITE_TINTS = ["#FFFFFF", "#F8FAFC", "#F1F5F9", "#E2E8F0", "#FFFFFF"];

export default function FooterWordmark() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Reveal progress (0 = hidden below viewport, 1 = fully revealed drawer)
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const progressRef = useRef(0);
  const overScrollRef = useRef(0);
  const latchedOpenRef = useRef(false);
  const wasAtBottomRef = useRef(false);
  const atBottomSinceRef = useRef(0);
  const settleTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef(0);
  const touchStartedAtBottomRef = useRef(false);
  const wakeAnimRef = useRef<(() => void) | null>(null);

  const hasInitializedCanvasRef = useRef(false);
  const initCanvasRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    progressRef.current = progress;
    if (progress > 0.01) {
      if (!hasInitializedCanvasRef.current) {
        hasInitializedCanvasRef.current = true;
        initCanvasRef.current?.();
      }
      wakeAnimRef.current?.();
    }
  }, [progress]);

  // Overscroll pull-to-reveal drawer physics (normal scroll stops at copyright bar)
  useEffect(() => {
    const clearSettleTimer = () => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
    };

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const isAtBottom = () => {
      const maxScroll = getMaxScroll();
      return maxScroll > 40 && window.scrollY >= maxScroll - 8;
    };

    const closeDrawer = () => {
      clearSettleTimer();
      overScrollRef.current = 0;
      latchedOpenRef.current = false;
      setIsDragging(false);
      setProgress(0);
    };

    const openDrawer = () => {
      clearSettleTimer();
      overScrollRef.current = WHEEL_DEADZONE + WHEEL_FULL_PULL;
      latchedOpenRef.current = true;
      setIsDragging(false);
      setProgress(1);
    };

    const checkBottomTransition = () => {
      const atBottom = isAtBottom();
      if (atBottom && !wasAtBottomRef.current) {
        atBottomSinceRef.current = performance.now();
      } else if (!atBottom && wasAtBottomRef.current) {
        atBottomSinceRef.current = 0;
      }
      wasAtBottomRef.current = atBottom;
      return atBottom;
    };

    const onScroll = () => {
      const atBottom = checkBottomTransition();
      const maxScroll = getMaxScroll();
      if (!atBottom && window.scrollY < maxScroll - 24) {
        if (overScrollRef.current > 0 || latchedOpenRef.current) {
          closeDrawer();
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      const atBottom = checkBottomTransition();

      if (e.deltaY < -4) {
        if (overScrollRef.current > 0 || latchedOpenRef.current) {
          closeDrawer();
        }
        return;
      }

      if (!atBottom || e.deltaY <= 0) return;
      if (performance.now() - atBottomSinceRef.current < BOTTOM_DWELL_MS) return;
      if (latchedOpenRef.current) return;

      const nextOver = Math.min(
        WHEEL_DEADZONE + WHEEL_FULL_PULL,
        overScrollRef.current + Math.min(e.deltaY, 120)
      );
      overScrollRef.current = nextOver;

      if (nextOver <= WHEEL_DEADZONE) return;

      const p = Math.min(1, (nextOver - WHEEL_DEADZONE) / WHEEL_FULL_PULL);
      setIsDragging(true);
      setProgress(p);

      clearSettleTimer();
      if (p >= 0.42) {
        settleTimerRef.current = window.setTimeout(openDrawer, 120);
      } else {
        settleTimerRef.current = window.setTimeout(closeDrawer, 520);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? 0;
      touchStartedAtBottomRef.current = checkBottomTransition();
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touchStartedAtBottomRef.current) return;
      const currentY = e.touches[0]?.clientY ?? 0;
      const pullUp = touchStartYRef.current - currentY;

      if (pullUp < -16 && (overScrollRef.current > 0 || latchedOpenRef.current)) {
        closeDrawer();
        return;
      }

      if (!isAtBottom() || pullUp <= TOUCH_DEADZONE) return;
      if (latchedOpenRef.current) return;

      const p = Math.min(1, (pullUp - TOUCH_DEADZONE) / TOUCH_FULL_PULL);
      overScrollRef.current = WHEEL_DEADZONE + p * WHEEL_FULL_PULL;
      setIsDragging(true);
      setProgress(p);
    };

    const onTouchEnd = () => {
      if (!touchStartedAtBottomRef.current || latchedOpenRef.current) return;
      const p =
        overScrollRef.current > WHEEL_DEADZONE
          ? (overScrollRef.current - WHEEL_DEADZONE) / WHEEL_FULL_PULL
          : 0;
      if (p >= 0.42) {
        openDrawer();
      } else if (p > 0) {
        closeDrawer();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && (latchedOpenRef.current || overScrollRef.current > 0)) {
        closeDrawer();
      }
    };

    checkBottomTransition();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearSettleTimer();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Pure-white edge-detected Unbounded hollow-border interactive particle canvas
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const off = document.createElement("canvas");
    const offCtx = off.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let disposed = false;
    let w = container.clientWidth || 1;
    let h = container.clientHeight || 1;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let dots: BorderDot[] = [];
    let rafId: number | null = null;
    const startTime = performance.now();

    const pointer = { x: -9999, y: -9999, active: false };

    const buildDots = () => {
      w = container.clientWidth || 1;
      h = container.clientHeight || 1;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Render crisp filled Unbounded text onto offscreen buffer, then extract ONLY exact outer/inner borders
      off.width = Math.max(1, Math.round(w));
      off.height = Math.max(1, Math.round(h));
      offCtx.clearRect(0, 0, off.width, off.height);

      const activeFontFamily = resolveWordmarkFontFamily();
      const applyFont = (px: number) => {
        offCtx.font = `600 ${px}px ${activeFontFamily}`;
        if ("letterSpacing" in offCtx) {
          (offCtx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
            `${(px * 0.045).toFixed(2)}px`;
        }
      };

      applyFont(100);
      const probeW = offCtx.measureText(WORDMARK_TEXT).width || 1;
      let fontSize = 100 * ((off.width * 0.94) / probeW);
      applyFont(fontSize);

      let metrics = offCtx.measureText(WORDMARK_TEXT);
      let ascent = metrics.actualBoundingBoxAscent || fontSize * 0.73;
      const maxHalfH = Math.max(14, off.height - 10);
      if (ascent * 0.54 > maxHalfH) {
        fontSize *= maxHalfH / (ascent * 0.54);
        applyFont(fontSize);
        metrics = offCtx.measureText(WORDMARK_TEXT);
        ascent = metrics.actualBoundingBoxAscent || fontSize * 0.73;
      }

      const descent = metrics.actualBoundingBoxDescent || 0;
      // Show top ~54% horizontally; bottom ~46% cleanly sliced below bottom edge
      const drawY = off.height + ascent * 0.46 - descent;

      offCtx.textAlign = "center";
      offCtx.textBaseline = "alphabetic";
      offCtx.fillStyle = "#ffffff";
      offCtx.fillText(WORDMARK_TEXT, off.width / 2, drawY);

      const imgW = off.width;
      const imgH = off.height;
      const data = offCtx.getImageData(0, 0, imgW, imgH).data;
      const alphaAt = (x: number, y: number) => {
        if (x < 0 || x >= imgW || y < 0 || y >= imgH) return 0;
        return data[(y * imgW + x) * 4 + 3];
      };

      const step = w < 640 ? 2 : 2;
      const edgeDist = step;
      const nextDots: BorderDot[] = [];

      for (let py = 0; py < imgH; py += step) {
        for (let px = 0; px < imgW; px += step) {
          const a = alphaAt(px, py);
          if (a < 130) continue;

          // Edge-only detection: keep pixel ONLY if an adjacent neighbor is transparent (hollow interior!)
          const isEdge =
            alphaAt(px - edgeDist, py) < 96 ||
            alphaAt(px + edgeDist, py) < 96 ||
            alphaAt(px, py - edgeDist) < 96 ||
            alphaAt(px, py + edgeDist) < 96;

          if (!isEdge) continue;

          const baseR = w < 640 ? 0.65 : 0.9;
          nextDots.push({
            ox: px,
            oy: py,
            x: px,
            y: py,
            vx: 0,
            vy: 0,
            r: baseR + Math.random() * (w < 640 ? 0.22 : 0.35),
            phase: Math.random() * Math.PI * 2,
            baseAlpha: 0.48 + Math.random() * 0.32,
            tint: WHITE_TINTS[Math.floor(Math.random() * WHITE_TINTS.length)],
            sparkleSeed: Math.random(),
          });
        }
      }

      dots = nextDots;
      drawFrame(performance.now());
    };

    const drawFrame = (now: number) => {
      const elapsed = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, w, h);

      // Subtle pure-white horizon mist along bottom cut (zero neon/color)
      const bgGrad = ctx.createRadialGradient(
        w * 0.5,
        h * 1.05,
        Math.min(w, h) * 0.1,
        w * 0.5,
        h * 1.05,
        Math.max(w * 0.52, 220)
      );
      bgGrad.addColorStop(0, "rgba(255, 255, 255, 0.08)");
      bgGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.025)");
      bgGrad.addColorStop(1, "rgba(6, 8, 15, 0)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Soft monochrome white cursor spotlight
      if (pointer.active) {
        const spotR = Math.max(85, w * 0.08);
        const spot = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          spotR
        );
        spot.addColorStop(0, "rgba(255, 255, 255, 0.14)");
        spot.addColorStop(0.5, "rgba(255, 255, 255, 0.04)");
        spot.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = spot;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, spotR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Sweeping diagonal diamond-white shimmer beam ("chamakta hua")
      const cycle = (elapsed % 4.4) / 4.4;
      const sweepPos = cycle < 0.72 ? -0.18 + (cycle / 0.72) * 1.36 : 1.5;
      const sweepX = sweepPos * w;
      const bandWidth = Math.max(120, w * 0.14);

      const repelR = Math.max(62, w * 0.068);
      const repelR2 = repelR * repelR;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        if (!prefersReducedMotion) {
          const driftY = Math.sin(elapsed * 1.4 + d.ox * 0.015 + d.phase * 0.25) * 0.45;
          const tx = d.ox;
          const ty = d.oy + driftY;

          let heat = 0;
          if (pointer.active) {
            const dx = d.x - pointer.x;
            const dy = d.y - pointer.y;
            const dist2 = dx * dx + dy * dy;
            if (dist2 < repelR2 && dist2 > 0.01) {
              const dist = Math.sqrt(dist2);
              const norm = (repelR - dist) / repelR;
              const force = norm * norm * 9.5;
              d.vx += (dx / dist) * force;
              d.vy += (dy / dist) * force;
              heat = norm;
            }
          }

          d.vx += (tx - d.x) * 0.09;
          d.vy += (ty - d.y) * 0.09;
          d.vx *= 0.82;
          d.vy *= 0.82;
          d.x += d.vx;
          d.y += d.vy;

          const speed = Math.min(1, Math.hypot(d.vx, d.vy) * 0.16);

          // Shimmer highlight when sweeping beam crosses this border particle
          const beamDist = Math.abs(d.ox - sweepX + (d.oy - h * 0.5) * 0.65);
          const beam =
            beamDist < bandWidth ? Math.pow(1 - beamDist / bandWidth, 2) : 0;

          // Subtle random diamond glint on ~6% of border particles
          const glint =
            d.sparkleSeed > 0.94
              ? Math.pow(Math.max(0, Math.sin(elapsed * 2.8 + d.phase * 3.1)), 6)
              : 0;

          const energy = Math.min(1, Math.max(heat, speed, beam * 1.1, glint));
          const r = d.r * (1 + energy * 0.55);
          const alpha = Math.min(1, d.baseAlpha + energy * 0.55);

          // Soft pure-white bloom halo only on high-energy/sparkling particles (keeps 60fps!)
          if (energy > 0.45) {
            ctx.globalAlpha = (energy - 0.4) * 0.36;
            ctx.fillStyle = "#FFFFFF";
            ctx.beginPath();
            ctx.arc(d.x, d.y, r * 2.7, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.globalAlpha = alpha;
          ctx.fillStyle = energy > 0.25 ? "#FFFFFF" : d.tint;
          ctx.beginPath();
          ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = Math.min(1, d.baseAlpha + 0.22);
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(d.ox, d.oy, d.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      if (disposed) return;
      if (progressRef.current <= 0.01) {
        rafId = null;
        return;
      }
      drawFrame(now);
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId !== null || disposed) return;
      rafId = window.requestAnimationFrame(tick);
    };
    wakeAnimRef.current = startLoop;

    let initialized = false;
    const ensureInitialized = () => {
      if (initialized || disposed) return;
      initialized = true;
      buildDots();
      const fontPromises: Promise<unknown>[] = [];
      if (document.fonts?.load) {
        const fontSpec = `600 96px ${resolveWordmarkFontFamily().split(",")[0].trim()}`;
        fontPromises.push(document.fonts.load(fontSpec, WORDMARK_TEXT).catch(() => null));
      }
      if (document.fonts?.ready) {
        fontPromises.push(document.fonts.ready);
      }
      Promise.all(fontPromises).then(() => {
        if (!disposed) {
          buildDots();
          if (progressRef.current > 0.01) startLoop();
        }
      });
    };
    initCanvasRef.current = ensureInitialized;

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const ro = new ResizeObserver(() => {
      if (!disposed && initialized) buildDots();
    });
    ro.observe(container);
    canvas.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerleave", onLeave, { passive: true });

    if (progressRef.current > 0.01) {
      ensureInitialized();
      startLoop();
    }

    return () => {
      disposed = true;
      initCanvasRef.current = null;
      wakeAnimRef.current = null;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const isRevealed = progress > 0.01;
  const translatePct = (1 - progress) * 100;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`fixed inset-x-0 bottom-[76px] md:bottom-0 z-[50] h-[52px] sm:h-[70px] lg:h-[90px] overflow-hidden bg-[#06080F] border-t border-white/[0.08] shadow-[0_-24px_60px_rgba(0,0,0,0.85)] select-none motion-reduce:transition-none ${
        isRevealed ? "pointer-events-auto" : "pointer-events-none"
      }`}
      style={{
        transform: `translate3d(0, ${translatePct}%, 0)`,
        opacity: isRevealed ? Math.min(1, progress * 1.25) : 0,
        visibility: isRevealed ? "visible" : "hidden",
        transition: isDragging
          ? "transform 110ms linear, opacity 140ms linear, visibility 0s linear 0s"
          : isRevealed
            ? "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease, visibility 0s linear 0s"
            : "transform 460ms cubic-bezier(0.32, 0, 0.67, 0), opacity 280ms ease, visibility 0s linear 460ms",
      }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
