import { useEffect, useMemo, useRef } from 'react';

export default function AtmosphereBackground({ confettiRef }) {
  const snowCanvasRef = useRef(null);
  const fxCanvasRef = useRef(null);

  const bgStars = useMemo(
    () =>
      Array.from({ length: 78 }, (_, i) => ({
        id: i,
        left: `${(i * 19.37) % 100}%`,
        top: `${(i * 31.13) % 100}%`,
        size: (i % 3) + 1.2,
        dur: `${2.6 + (i % 5) * 0.7}s`,
        delay: `${(i % 7) * 0.4}s`,
      })),
    []
  );

  const garlandBulbs = useMemo(() => {
    const palette = ['#f6c96e', '#ffad5a', '#e85d6c', '#52b788', '#fff3d6'];
    return Array.from({ length: 19 }, (_, i) => {
      const x = 30 + (i / 18) * 1380;
      const y = 26 + Math.abs(Math.sin((x / 360) * Math.PI)) * 13;
      return {
        id: i,
        x,
        y,
        color: palette[i % palette.length],
        dur: `${2 + (i % 4) * 0.5}s`,
        delay: `${i * 0.16}s`,
      };
    });
  }, []);

  useEffect(() => {
    const snowCanvas = snowCanvasRef.current;
    const fxCanvas = fxCanvasRef.current;
    if (!snowCanvas || !fxCanvas) return;
    const sCtx = snowCanvas.getContext('2d');
    const fCtx = fxCanvas.getContext('2d');

    let flakes = [];
    let sparks = [];
    let animId = 0;
    let lastSpark = 0;

    const resize = () => {
      snowCanvas.width = window.innerWidth;
      snowCanvas.height = window.innerHeight;
      fxCanvas.width = window.innerWidth;
      fxCanvas.height = window.innerHeight;
      const count = window.innerWidth < 640 ? 44 : 80;
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * snowCanvas.width,
        y: Math.random() * snowCanvas.height,
        r: Math.random() * 2.3 + 0.8,
        sy: Math.random() * 0.65 + 0.3,
        ang: Math.random() * Math.PI * 2,
        sa: Math.random() * 0.015 + 0.008,
        op: Math.random() * 0.55 + 0.2,
      }));
    };

    const drawStar = (ctx, x, y, r, rot, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        ctx.lineTo(
          Math.cos(((18 + i * 72) * Math.PI) / 180) * r,
          -Math.sin(((18 + i * 72) * Math.PI) / 180) * r
        );
        ctx.lineTo(
          Math.cos(((54 + i * 72) * Math.PI) / 180) * (r * 0.42),
          -Math.sin(((54 + i * 72) * Math.PI) / 180) * (r * 0.42)
        );
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const onPointer = (e) => {
      const now = performance.now();
      if (now - lastSpark < 28) return;
      lastSpark = now;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      const y = e.touches ? e.touches[0].clientY : e.clientY;
      sparks.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.8,
        vy: -0.4 - Math.random() * 0.5,
        r: Math.random() * 2.8 + 1.5,
        rot: Math.random() * Math.PI,
        alpha: 0.9,
      });
    };

    const loop = () => {
      sCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
      for (const f of flakes) {
        f.ang += f.sa;
        f.y += f.sy;
        f.x += Math.sin(f.ang) * 0.45;
        if (f.y > snowCanvas.height + 6) {
          f.y = -6;
          f.x = Math.random() * snowCanvas.width;
        }
        sCtx.beginPath();
        sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        sCtx.fillStyle = `rgba(250,245,235,${f.op})`;
        sCtx.fill();
      }

      fCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
      sparks = sparks.filter((s) => s.alpha > 0.04);
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.rot += 0.04;
        s.alpha -= 0.028;
        drawStar(fCtx, s.x, s.y, s.r, s.rot, '#f6c96e', s.alpha);
      }

      confettiRef.current = confettiRef.current.filter(
        (p) => p.y < fxCanvas.height + 24 && p.alpha > 0.05
      );
      for (const p of confettiRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        if (p.y > fxCanvas.height * 0.72) p.alpha -= 0.014;
        drawStar(fCtx, p.x, p.y, p.r, p.rot, p.color, p.alpha);
      }

      animId = requestAnimationFrame(loop);
    };

    resize();
    loop();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('touchmove', onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('touchmove', onPointer);
    };
  }, [confettiRef]);

  return (
    <>
      <div
        className="fixed inset-0 -z-20"
        style={{
          background:
            'radial-gradient(circle at 20% 10%, rgba(246,201,110,0.09), transparent 36%), radial-gradient(circle at 80% 14%, rgba(232,168,190,0.08), transparent 35%), linear-gradient(180deg, #071024 0%, #0f1f40 54%, #1c315e 100%)',
        }}
      />

      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        {bgStars.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full bg-[#fff9e8]"
            style={{
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              boxShadow: '0 0 8px rgba(246,201,110,0.65)',
              animation: `twinkle ${s.dur} ease-in-out ${s.delay} infinite`,
            }}
          />
        ))}
      </div>

      <canvas ref={snowCanvasRef} className="fixed inset-0 pointer-events-none z-[1]" aria-hidden="true" />
      <canvas ref={fxCanvasRef} className="fixed inset-0 pointer-events-none z-[45]" aria-hidden="true" />

      <div className="fixed top-0 left-0 w-full h-16 pointer-events-none z-20 overflow-hidden" aria-hidden="true">
        <svg className="w-full h-full" viewBox="0 0 1440 72" preserveAspectRatio="none">
          <path d="M-10,12 Q180,54 360,14 T720,16 T1080,14 T1450,12" fill="none" stroke="rgba(246,201,110,0.45)" strokeWidth="2" />
          {garlandBulbs.map((b) => (
            <g key={b.id}>
              <rect x={b.x - 3} y={b.y - 4} width="6" height="6" rx="1" fill="#2a3441" />
              <ellipse
                cx={b.x}
                cy={b.y + 7}
                rx="5.2"
                ry="7"
                fill={b.color}
                style={{ color: b.color, animation: `bulbPulse ${b.dur} ease-in-out ${b.delay} infinite` }}
              />
            </g>
          ))}
        </svg>
      </div>
    </>
  );
}
