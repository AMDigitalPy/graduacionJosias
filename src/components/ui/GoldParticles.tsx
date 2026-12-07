import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  phase: number;
  baseAlpha: number;
  hueWarmth: number;
}

export function GoldParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];

    const createParticles = () => {
      const count = Math.min(46, Math.max(20, Math.floor((width * height) / 36000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.9 + 0.6,
        speedY: Math.random() * 0.24 + 0.08,
        driftX: (Math.random() - 0.5) * 0.18,
        phase: Math.random() * Math.PI * 2,
        baseAlpha: Math.random() * 0.42 + 0.12,
        hueWarmth: Math.random(),
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    resize();
    window.addEventListener('resize', resize);

    let tick = 0;
    const render = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y -= p.speedY;
        p.x += p.driftX + Math.sin(tick + p.phase) * 0.12;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const shimmer = 0.55 + 0.45 * Math.sin(tick * 1.9 + p.phase);
        const alpha = p.baseAlpha * shimmer;

        // Glow sutil en tono champagne / dorado
        const r = p.radius * 3.4;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        const color = p.hueWarmth > 0.45 ? '243, 229, 171' : '212, 175, 55';
        grad.addColorStop(0, `rgba(${color}, ${alpha})`);
        grad.addColorStop(0.45, `rgba(${color}, ${alpha * 0.35})`);
        grad.addColorStop(1, `rgba(${color}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 opacity-85"
    />
  );
}
