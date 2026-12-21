import { useEffect, useRef, useCallback } from 'react';
import { RotateCcw, Sparkles, Ticket } from 'lucide-react';
import { CONFIG } from '../data/config';

export default function SurpriseScratchView({
  scratchPercent,
  setScratchPercent,
  scratchRevealed,
  setScratchRevealed,
  scratchRevealedRef,
  burstConfetti,
  showToast,
}) {
  const scratchCanvasRef = useRef(null);
  const lastScratchWidthRef = useRef(0);
  const isScratchingRef = useRef(false);
  const scratchTickRef = useRef(0);

  const initScratchCanvas = useCallback(() => {
    const canvas = scratchCanvasRef.current;
    if (!canvas || !canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(260, Math.round(rect.width || 560));
    const h = Math.max(240, Math.round(rect.height || 320));
    canvas.width = w;
    canvas.height = h;
    lastScratchWidthRef.current = w;
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'source-over';

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#c89535');
    grad.addColorStop(0.32, '#fae09e');
    grad.addColorStop(0.68, '#d9a441');
    grad.addColorStop(1, '#fff0c4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.strokeStyle = 'rgba(72, 42, 6, 0.34)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.restore();

    for (let i = 0; i < 95; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.48)' : 'rgba(110,68,12,0.18)';
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 2 + 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    const titleSize = Math.max(19, Math.min(27, Math.round(w * 0.048)));
    const subSize = Math.max(13, Math.min(16, Math.round(w * 0.028)));
    ctx.fillStyle = '#3b2406';
    ctx.textAlign = 'center';
    ctx.font = `700 ${titleSize}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('🎟️ Raspa aquí', w / 2, h / 2 - 4);
    ctx.font = `600 ${subSize}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = 'rgba(59, 36, 6, 0.82)';
    ctx.fillText(`para descubrir tu cupón del ${CONFIG.specialDay} ✨`, w / 2, h / 2 + titleSize * 0.95);

    scratchRevealedRef.current = false;
    isScratchingRef.current = false;
    scratchTickRef.current = 0;
    setScratchPercent(0);
    setScratchRevealed(false);
  }, [scratchRevealedRef, setScratchPercent, setScratchRevealed]);

  const revealScratchCoupon = useCallback(() => {
    if (scratchRevealedRef.current) return;
    scratchRevealedRef.current = true;
    isScratchingRef.current = false;
    setScratchPercent(100);
    setScratchRevealed(true);
    burstConfetti(75);
    showToast('¡Cupón desbloqueado! Vale por nuestro plan perfecto 🎟️');
  }, [burstConfetti, scratchRevealedRef, setScratchPercent, setScratchRevealed, showToast]);

  useEffect(() => {
    const t = !scratchRevealedRef.current
      ? setTimeout(() => {
          if (!scratchRevealedRef.current) initScratchCanvas();
        }, 60)
      : null;

    const onResize = () => {
      if (scratchRevealedRef.current) return;
      const parent = scratchCanvasRef.current?.parentElement;
      if (!parent) return;
      const nextWidth = Math.round(parent.getBoundingClientRect().width || 0);
      if (Math.abs(nextWidth - lastScratchWidthRef.current) > 8) {
        initScratchCanvas();
      }
    };

    window.addEventListener('resize', onResize);
    return () => {
      if (t) clearTimeout(t);
      window.removeEventListener('resize', onResize);
    };
  }, [initScratchCanvas, scratchRevealedRef]);

  const handleScratch = (clientX, clientY) => {
    if (scratchRevealedRef.current || scratchRevealed) return;
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (clientX - rect.left) * (canvas.width / rect.width);
    const y = (clientY - rect.top) * (canvas.height / rect.height);
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fill();

    scratchTickRef.current += 1;
    if (scratchTickRef.current % 5 !== 0) return;

    try {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const sampleStep = 16;
      for (let i = 3; i < data.length; i += sampleStep) {
        if (data[i] === 0) cleared++;
      }
      const pct = Math.min(100, Math.round((cleared / (data.length / sampleStep)) * 100));
      setScratchPercent(pct);
      if (pct >= 45) revealScratchCoupon();
    } catch {
      // Si el navegador bloquea leer píxeles, queda el botón "Ver completo"
    }
  };

  return (
    <section className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <span className="text-xs uppercase tracking-[0.22em] text-[#f6c96e] font-bold">Solo para ti</span>
        <h2 className="font-serif-title text-4xl sm:text-5xl font-semibold text-[#faf5eb] mt-1">
          Raspa y <span className="italic text-[#f6c96e]">descubre</span>
        </h2>
        <p className="text-sm text-[#faf5eb]/75 mt-1.5">
          Frota la capa dorada con tu dedo o mouse para revelar tu cupón especial del {CONFIG.specialDay}.
        </p>
      </div>

      <div className="glass-card rounded-3xl p-4 sm:p-5">
        <div className="relative w-full rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          {/* Cupón Dorado escondido dentro del raspa y descubre */}
          <div className="relative z-0 rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#2a1f10] via-[#172645] to-[#2e1a24] border-2 border-dashed border-[#f6c96e]/70">
            <div className="flex items-center justify-between gap-3 border-b border-[#f6c96e]/30 pb-4 mb-4">
              <div className="flex items-center gap-2.5">
                <Ticket className="w-6 h-6 text-[#f6c96e] shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#f6c96e] font-bold">
                    {CONFIG.coupon.eyebrow}
                  </p>
                  <h3 className="font-serif-title text-2xl sm:text-3xl text-[#faf5eb] leading-tight">
                    {CONFIG.coupon.title}
                  </h3>
                </div>
              </div>
              <span className="font-script-cap text-3xl text-[#f6c96e] shrink-0">{CONFIG.coupon.year}</span>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#faf5eb]/90">
              {CONFIG.coupon.items.map((item) => (
                <li
                  key={item.text}
                  className="flex items-center gap-2.5 bg-white/5 rounded-xl px-3.5 py-2.5 border border-[#f6c96e]/25"
                >
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 pt-3 border-t border-[#f6c96e]/20 text-center text-xs italic text-[#fbe6ba]/85">
              {CONFIG.coupon.footer}
            </p>
          </div>

          <canvas
            ref={scratchCanvasRef}
            className={`absolute inset-0 w-full h-full z-10 rounded-3xl touch-none cursor-grab active:cursor-grabbing transition-opacity duration-500 ${
              scratchRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
            onPointerDown={(e) => {
              isScratchingRef.current = true;
              e.currentTarget.setPointerCapture?.(e.pointerId);
              handleScratch(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (isScratchingRef.current) handleScratch(e.clientX, e.clientY);
            }}
            onPointerUp={() => { isScratchingRef.current = false; }}
            onPointerCancel={() => { isScratchingRef.current = false; }}
            onPointerLeave={() => { isScratchingRef.current = false; }}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[#faf5eb]/75 font-medium">
            {scratchRevealed
              ? '¡Cupón descubierto! 🎟️'
              : scratchPercent > 0
              ? `${scratchPercent}% descubierto`
              : 'Desliza sobre el dorado para raspar'}
          </span>
          <div className="flex items-center gap-2">
            {!scratchRevealed && (
              <button
                type="button"
                onClick={revealScratchCoupon}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#f6c96e]/15 hover:bg-[#f6c96e]/25 border border-[#f6c96e]/35 text-[#fbe6ba] font-semibold transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ver completo</span>
              </button>
            )}
            <button
              type="button"
              onClick={initScratchCanvas}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#faf5eb] font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Volver a cubrir</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
