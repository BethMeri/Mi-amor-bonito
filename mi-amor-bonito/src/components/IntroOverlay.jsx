import { Sparkles } from 'lucide-react';
import { CONFIG } from '../data/config';

export default function IntroOverlay({ open, leaving, onUnwrap }) {
  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-[80] flex items-center justify-center p-4 transition-all duration-700 ${
        leaving ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 34%, rgba(246,201,110,0.16), transparent 45%), linear-gradient(180deg, #071024 0%, #0e1d3c 55%, #192d57 100%)',
      }}
    >
      <div className="glass-card w-full max-w-md rounded-3xl p-8 sm:p-10 text-center border-[#f6c96e]/45 relative">
        <div className="flex justify-center mb-4">
          <svg className="w-24 h-16 drop-shadow-[0_0_20px_rgba(246,201,110,0.55)]" viewBox="0 0 120 80" fill="none">
            <path d="M60 40 C40 8 8 10 16 38 C20 55 46 52 60 40 Z" fill="#f6c96e" stroke="#fff5d6" strokeWidth="1.2" />
            <path d="M60 40 C80 8 112 10 104 38 C100 55 74 52 60 40 Z" fill="#f6c96e" stroke="#fff5d6" strokeWidth="1.2" />
            <path d="M55 44 L36 74 L49 69 L58 76 L60 46 Z" fill="#e0ab46" />
            <path d="M65 44 L84 74 L71 69 L62 76 L60 46 Z" fill="#e0ab46" />
            <circle cx="60" cy="41" r="14" fill="#fbe6ba" stroke="#b37f24" strokeWidth="2" />
            <text x="60" y="46" textAnchor="middle" fill="#071024" fontSize="13" fontWeight="800">
              {CONFIG.specialDay}
            </text>
          </svg>
        </div>

        <span className="text-[11px] uppercase tracking-[0.24em] text-[#f6c96e] font-bold">
          Felices 2 añitos 2 meses y Feliz Navidad Adelantada mi amor bonito ugu
        </span>
        <h1 className="font-serif-title text-4xl sm:text-5xl font-semibold text-[#faf5eb] mt-2 leading-tight">
          Para {CONFIG.boyfriendName}
        </h1>
        <p className="text-sm text-[#faf5eb]/75 mt-2">
          Un regalito especial por nuestro último mes del año y navidad 🎄✨
        </p>

        <button
          type="button"
          onClick={onUnwrap}
          className="mt-8 inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#f6c96e] via-[#fbe6ba] to-[#f6c96e] text-[#071024] font-bold text-sm sm:text-base shadow-[0_0_28px_rgba(246,201,110,0.5)] hover:scale-105 active:scale-95 transition-transform"
        >
          <Sparkles className="w-4 h-4" />
          <span>Toca para abrir uwu</span>
        </button>
      </div>
    </div>
  );
}
