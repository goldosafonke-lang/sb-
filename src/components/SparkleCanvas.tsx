import { useEffect, useRef } from 'react';

interface SparkleCanvasProps {
  className?: string;
  active?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
  spriteIdx: number;
}

const TINTS = ['255,255,255', '224,242,254', '167,243,208', '254,202,202'];

function createGlowSprite(rgb: string): HTMLCanvasElement {
  const s = 32;
  const off = document.createElement('canvas');
  off.width = s;
  off.height = s;
  const gctx = off.getContext('2d');
  if (gctx) {
    const grad = gctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    grad.addColorStop(0, `rgba(${rgb}, 1)`);
    grad.addColorStop(0.35, `rgba(${rgb}, 0.35)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, s, s);
  }
  return off;
}

export function SparkleCanvas({ className = '', active = true }: SparkleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Pre-render 4 tiny glow sprites once (eliminates per-frame createRadialGradient allocations)
    const sprites = TINTS.map(createGlowSprite);
    const particles: Particle[] = [];

    let rafId = 0;
    let width = 0;
    let height = 0;
    let running = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = width < 768 ? 20 : 34;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.05 - Math.random() * 0.12,
        size: 5 + Math.random() * 11,
        alpha: 0.2 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        speed: 0.012 + Math.random() * 0.022,
        spriteIdx: i % sprites.length,
      });
    }

    const render = () => {
      if (!activeRef.current || document.hidden) {
        running = false;
        ctx.clearRect(0, 0, width, height);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.speed;

        if (p.y < -14) {
          p.y = height + 14;
          p.x = Math.random() * width;
        }
        if (p.x < -14) p.x = width + 14;
        if (p.x > width + 14) p.x = -14;

        const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(p.phase));
        ctx.globalAlpha = p.alpha * twinkle;
        const half = p.size * 0.5;
        ctx.drawImage(sprites[p.spriteIdx], p.x - half, p.y - half, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(render);
    };

    const startIfNeeded = () => {
      if (!running && activeRef.current && !document.hidden) {
        running = true;
        rafId = window.requestAnimationFrame(render);
      }
    };

    const onVisibility = () => startIfNeeded();
    const onScrollCheck = () => startIfNeeded();

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('scroll', onScrollCheck, { passive: true });
    startIfNeeded();

    return () => {
      running = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('scroll', onScrollCheck);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
