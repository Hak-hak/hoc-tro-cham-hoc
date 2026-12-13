import React, { useEffect, useRef } from 'react';

interface ConfettiCanvasProps {
  active: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  shape: 'rect' | 'circle' | 'strip';
  opacity: number;
}

const COLORS = ['#ff3b6b', '#ff7c00', '#ffd000', '#10c98f', '#00a8e8', '#7b2cbf', '#0a6962'];

export const ConfettiCanvas: React.FC<ConfettiCanvasProps> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = Array.from({ length: 120 }, (_, i) => {
      const fromLeft = i % 2 === 0;
      return {
        x: fromLeft ? canvas.width * (0.1 + Math.random() * 0.35) : canvas.width * (0.55 + Math.random() * 0.35),
        y: -20 - Math.random() * 260,
        vx: (Math.random() - 0.5) * 4.5,
        vy: 2.2 + Math.random() * 3.8,
        size: 6 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        color: COLORS[i % COLORS.length],
        shape: i % 3 === 0 ? 'circle' : i % 3 === 1 ? 'strip' : 'rect',
        opacity: 1,
      };
    });

    const start = performance.now();
    const duration = 5600;

    const tick = (now: number) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const fade = elapsed > duration - 1400 ? Math.max(0, (duration - elapsed) / 1400) : 1;

      particles.forEach((p) => {
        p.x += p.vx + Math.sin(elapsed * 0.003 + p.rotation) * 0.6;
        p.y += p.vy;
        p.vy = Math.min(p.vy + 0.035, 6.2);
        p.rotation += p.vRot;

        if (p.y > canvas.height + 24 && elapsed < duration - 1800) {
          p.y = -16;
          p.x = Math.random() * canvas.width;
          p.vy = 2 + Math.random() * 3.2;
        }

        ctx.save();
        ctx.globalAlpha = p.opacity * fade;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'strip') {
          ctx.fillRect(-p.size * 0.7, -p.size * 0.25, p.size * 1.4, p.size * 0.5);
        } else {
          ctx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size);
        }
        ctx.restore();
      });

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-50 pointer-events-none no-print"
      aria-hidden="true"
    />
  );
};
