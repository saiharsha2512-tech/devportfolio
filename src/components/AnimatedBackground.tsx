import { useEffect, useRef } from 'react';
import type { BackgroundStyle, ThemeId, ThemeMode } from '../types/portfolio';
import { hexToRgba, THEME_DEFINITIONS } from '../utils/portfolio';

interface AnimatedBackgroundProps {
  styleMode: BackgroundStyle;
  themeId: ThemeId;
  mode: ThemeMode;
}

interface NodeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export function AnimatedBackground({
  styleMode,
  themeId,
  mode,
}: AnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = THEME_DEFINITIONS[themeId]?.[mode] ?? THEME_DEFINITIONS.cobalt[mode];

  useEffect(() => {
    if (styleMode !== 'constellation') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const pointer = { x: -1000, y: -1000, active: false };

    const setSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    const particleCount = Math.min(54, Math.max(26, Math.floor((width * height) / 26000)));
    const particles: NodeParticle[] = Array.from({ length: particleCount }, (_, i) => {
      // Deterministic-feeling spread using golden-ratio hash so layout feels even
      const seedA = ((i * 73.13) % 100) / 100;
      const seedB = ((i * 41.79) % 100) / 100;
      const angle = (i * 2.39996) % (Math.PI * 2);
      const speed = 0.22 + (i % 5) * 0.06;
      return {
        x: seedA * width,
        y: seedB * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 1.6 + (i % 3) * 0.7,
      };
    });

    const nodeColor = hexToRgba(tokens.accent, mode === 'dark' ? 0.52 : 0.42);
    const secondaryNodeColor = hexToRgba(
      tokens.accentSecondary,
      mode === 'dark' ? 0.42 : 0.34,
    );
    const lineRgb = tokens.accent;
    const maxDist = 155;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;

          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 22500 && distSq > 4) {
              const pull = 0.004;
              p.x += dx * pull;
              p.y += dy * pull;
            }
          }
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const strength = 1 - dist / maxDist;
            ctx.strokeStyle = hexToRgba(
              lineRgb,
              strength * (mode === 'dark' ? 0.28 : 0.22),
            );
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < 170) {
            const pstrength = 1 - pdist / 170;
            ctx.strokeStyle = hexToRgba(
              tokens.accentSecondary,
              pstrength * (mode === 'dark' ? 0.42 : 0.3),
            );
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = i % 3 === 0 ? secondaryNodeColor : nodeColor;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      drawFrame();
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const handleMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else if (!reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    window.addEventListener('resize', setSize);
    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave);
    document.addEventListener('visibilitychange', handleVisibility);

    loop();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', setSize);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [styleMode, themeId, mode, tokens.accent, tokens.accentSecondary]);

  if (styleMode === 'minimal') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{ backgroundImage: tokens.heroWash }}
      />
    );
  }

  if (styleMode === 'constellation') {
    return (
      <div
        aria-hidden="true"
        data-background-style="constellation"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(65% 55% at 78% 16%, ${hexToRgba(
              tokens.accent,
              mode === 'dark' ? 0.16 : 0.11,
            )} 0%, transparent 72%)`,
          }}
        />
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>
    );
  }

  if (styleMode === 'contours') {
    const dotColor = hexToRgba(tokens.accent, mode === 'dark' ? 0.24 : 0.22);
    const beamA = hexToRgba(tokens.accent, mode === 'dark' ? 0.2 : 0.14);
    const beamB = hexToRgba(tokens.accentSecondary, mode === 'dark' ? 0.16 : 0.12);

    return (
      <div
        aria-hidden="true"
        data-background-style="contours"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Architectural dot matrix */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(${dotColor} 1.4px, transparent 1.4px)`,
            backgroundSize: '44px 44px',
          }}
        />
        {/* Sweeping atmospheric light beam */}
        <div
          className="animate-beam-sweep absolute -top-[20%] left-0 h-[140%] w-[38%]"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${beamA} 45%, ${beamB} 60%, transparent 100%)`,
          }}
        />
      </div>
    );
  }

  // Default: 'aurora' — unmistakable smooth drifting radial color fields
  const orbPrimary = hexToRgba(tokens.accent, mode === 'dark' ? 0.34 : 0.24);
  const orbSecondary = hexToRgba(tokens.accentSecondary, mode === 'dark' ? 0.26 : 0.2);
  const orbBand = hexToRgba(tokens.bgMarquee, mode === 'dark' ? 0.32 : 0.14);

  return (
    <div
      aria-hidden="true"
      data-background-style="aurora"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="animate-aurora-a absolute -top-[18%] -right-[8%] h-[68vw] max-h-[820px] w-[68vw] max-w-[820px] rounded-full"
        style={{
          background: `radial-gradient(circle, ${orbPrimary} 0%, transparent 66%)`,
        }}
      />
      <div
        className="animate-aurora-b absolute top-[26%] -left-[16%] h-[62vw] max-h-[760px] w-[62vw] max-w-[760px] rounded-full"
        style={{
          background: `radial-gradient(circle, ${orbSecondary} 0%, transparent 68%)`,
        }}
      />
      <div
        className="animate-aurora-c absolute -bottom-[22%] right-[14%] h-[58vw] max-h-[720px] w-[58vw] max-w-[720px] rounded-full"
        style={{
          background: `radial-gradient(circle, ${orbBand} 0%, transparent 68%)`,
        }}
      />
    </div>
  );
}
