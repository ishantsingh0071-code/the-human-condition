import React, { useEffect, useRef } from 'react';
import { WorldId } from '../types/game';

interface ParticleCanvasProps {
  worldId: WorldId;
  reducedMotion: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  hue: 'violet' | 'blue' | 'silver';
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({ worldId, reducedMotion }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const count = reducedMotion ? 16 : 48;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * (worldId === 'machine' ? 18 : 10),
      vy: (Math.random() - 0.5) * (worldId === 'void' ? 6 : 12),
      r: 0.8 + Math.random() * 1.8,
      alpha: 0.14 + Math.random() * 0.32,
      hue: i % 3 === 0 ? 'violet' : i % 3 === 1 ? 'blue' : 'silver',
    }));

    const colorMap: Record<Particle['hue'], string> = {
      violet: '139, 92, 246',
      blue: '59, 130, 246',
      silver: '203, 213, 225',
    };

    const drawFrame = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      const dt = Math.min(rawDt, 0.05);
      lastTime = now;

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Subtle atmospheric radial nebula wash tuned to worldId
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.25, 20, w * 0.5, h * 0.3, Math.max(w, h) * 0.7);
      if (worldId === 'mirror' || worldId === 'creation') {
        grad.addColorStop(0, 'rgba(139, 92, 246, 0.09)');
      } else if (worldId === 'society' || worldId === 'machine' || worldId === 'mindlab') {
        grad.addColorStop(0, 'rgba(59, 130, 246, 0.09)');
      } else {
        grad.addColorStop(0, 'rgba(99, 102, 241, 0.08)');
      }
      grad.addColorStop(1, 'rgba(8, 9, 13, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10;
          if (p.y > h + 10) p.y = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colorMap[p.hue]}, ${p.alpha})`;
        ctx.fill();

        // Subtle neural/constellation links for MindLab, Void, Crossroads
        if (worldId === 'mindlab' || worldId === 'void' || worldId === 'crossroads') {
          for (let j = i + 1; j < Math.min(i + 6, particles.length); j++) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 115) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - dist / 115) * 0.09})`;
              ctx.lineWidth = 0.7;
              ctx.stroke();
            }
          }
        }
      }

      if (!reducedMotion) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    animId = requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [worldId, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};
