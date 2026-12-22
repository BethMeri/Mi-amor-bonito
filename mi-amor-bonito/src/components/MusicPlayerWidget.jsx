import { Music, Pause, Play } from 'lucide-react';
import { CONFIG } from '../data/config';

export default function MusicPlayerWidget({ isMusicPlaying, musicLabel, onToggle }) {
  return (
    <div className="fixed bottom-20 right-4 sm:bottom-4 sm:right-4 z-40 flex flex-col items-center w-full max-w-[calc(100vw-2rem)] sm:max-w-[240px]">
      {/* Parejita de muñecos de nieve apenas un poquito más arriba */}
      <div className="flex items-end justify-center -space-x-2 -mb-[7px] relative z-10 pointer-events-none select-none">
        {/* Muñeco 1: inclinado suavemente hacia la derecha */}
        <svg
          viewBox="0 0 80 86"
          className="w-12 h-[54px] shrink-0 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] rotate-[5deg]"
          style={{ animation: 'gentleSway 3.6s ease-in-out infinite', transformOrigin: '50% 100%' }}
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="snowGrad1" cx="38%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="75%" stopColor="#eef4fb" />
              <stop offset="100%" stopColor="#cfdced" />
            </radialGradient>
          </defs>
          {/* Bracito extendido hacia su pareja */}
          <path d="M56,54 Q67,50 75,46" stroke="#6b4423" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M22,52 L11,45" stroke="#6b4423" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Cuerpo */}
          <circle cx="40" cy="60" r="19" fill="url(#snowGrad1)" />
          {/* Botones */}
          <circle cx="40" cy="56" r="1.9" fill="#1e293b" />
          <circle cx="40" cy="63" r="1.9" fill="#1e293b" />
          {/* Cabeza */}
          <circle cx="40" cy="34" r="13.5" fill="url(#snowGrad1)" />
          {/* Bufanda */}
          <path d="M27,44 Q40,51 53,44" fill="none" stroke="#c43b4d" strokeWidth="5.2" strokeLinecap="round" />
          <path d="M47,46 L50,59 L44,57 Z" fill="#c43b4d" />
          <path d="M29,44 Q40,49.5 51,44" fill="none" stroke="#f6c96e" strokeWidth="1.6" strokeDasharray="3 2" />
          {/* Mejillas */}
          <ellipse cx="31.5" cy="36" rx="2.9" ry="1.8" fill="#fb7185" opacity="0.55" />
          <ellipse cx="48.5" cy="36" rx="2.9" ry="1.8" fill="#fb7185" opacity="0.55" />
          {/* Ojos tiernos */}
          <circle cx="35" cy="32.5" r="2.1" fill="#0f172a" />
          <circle cx="34.4" cy="31.8" r="0.7" fill="#ffffff" />
          <circle cx="45" cy="32.5" r="2.1" fill="#0f172a" />
          <circle cx="44.4" cy="31.8" r="0.7" fill="#ffffff" />
          {/* Nariz de zanahoria */}
          <polygon points="40,34.5 48,36.8 40,38.8" fill="#f97316" />
          {/* Sonrisa */}
          <path d="M35.5,40.5 Q40,43.8 44.5,40.5" fill="none" stroke="#334155" strokeWidth="1.35" strokeLinecap="round" />
          {/* Sombrero */}
          <rect x="25" y="18" width="30" height="5" rx="2.5" fill="#7f1d1d" />
          <rect x="29" y="7" width="22" height="12" rx="3" fill="#991b1b" />
          <rect x="29" y="15" width="22" height="3.2" fill="#f6c96e" />
        </svg>

        {/* Corazoncito flotante entre ambos */}
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 -mx-1 mb-10 shrink-0 drop-shadow-[0_0_8px_rgba(251,113,133,0.85)] animate-pulse"
          aria-hidden="true"
        >
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill="#fb7185"
          />
        </svg>

        {/* Muñeco 2: inclinado suavemente hacia la izquierda */}
        <svg
          viewBox="0 0 80 86"
          className="w-11 h-[48px] shrink-0 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] -rotate-[6deg]"
          style={{ animation: 'gentleSway 4.2s ease-in-out infinite reverse', transformOrigin: '50% 100%' }}
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="snowGrad2" cx="38%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="75%" stopColor="#eef4fb" />
              <stop offset="100%" stopColor="#cfdced" />
            </radialGradient>
          </defs>
          {/* Bracito extendido hacia su pareja */}
          <path d="M24,55 Q13,51 5,47" stroke="#6b4423" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M57,54 L68,47" stroke="#6b4423" strokeWidth="2.1" fill="none" strokeLinecap="round" />
          {/* Cuerpo */}
          <circle cx="40" cy="61" r="18" fill="url(#snowGrad2)" />
          {/* Botones */}
          <circle cx="40" cy="57" r="1.8" fill="#1e293b" />
          <circle cx="40" cy="64" r="1.8" fill="#1e293b" />
          {/* Cabeza */}
          <circle cx="40" cy="36" r="13" fill="url(#snowGrad2)" />
          {/* Bufanda */}
          <path d="M28,46 Q40,52.5 52,46" fill="none" stroke="#38bdf8" strokeWidth="4.8" strokeLinecap="round" />
          <path d="M33,48 L30,60 L36,58 Z" fill="#38bdf8" />
          <path d="M30,46 Q40,51 50,46" fill="none" stroke="#e0f2fe" strokeWidth="1.5" strokeDasharray="3 2" />
          {/* Mejillas */}
          <ellipse cx="32" cy="38" rx="2.8" ry="1.7" fill="#fb7185" opacity="0.55" />
          <ellipse cx="48" cy="38" rx="2.8" ry="1.7" fill="#fb7185" opacity="0.55" />
          {/* Ojos tiernos */}
          <circle cx="35.3" cy="34.5" r="2" fill="#0f172a" />
          <circle cx="34.7" cy="33.8" r="0.7" fill="#ffffff" />
          <circle cx="44.7" cy="34.5" r="2" fill="#0f172a" />
          <circle cx="44.1" cy="33.8" r="0.7" fill="#ffffff" />
          {/* Nariz de zanahoria */}
          <polygon points="40,36.5 47.5,38.5 40,40.5" fill="#f97316" />
          {/* Sonrisa */}
          <path d="M36,42 Q40,45 44,42" fill="none" stroke="#334155" strokeWidth="1.3" strokeLinecap="round" />
          {/* Gorro azul con pompón */}
          <path d="M27,26 C27,15 53,15 53,26 Z" fill="#1d4ed8" />
          <rect x="25.5" y="23.5" width="29" height="5" rx="2.5" fill="#bfdbfe" />
          <circle cx="40" cy="14" r="3.6" fill="#ffffff" />
        </svg>
      </div>

      <aside className="glass-card rounded-2xl p-2.5 flex items-center gap-2.5 w-full">
        <button
          type="button"
          onClick={onToggle}
          aria-label={isMusicPlaying ? 'Pausar música' : 'Reproducir música'}
          className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center border border-white/15 vinyl-spin ${
            isMusicPlaying ? '' : '[animation-play-state:paused]'
          }`}
        >
          <span className="w-5 h-5 rounded-full bg-[#f6c96e] flex items-center justify-center">
            <Music className="w-2.5 h-2.5 text-[#071024]" />
          </span>
        </button>

        <div className="min-w-0 flex-1 pr-1">
          <div className="flex items-center gap-1.5">
            <p className="text-xs font-bold text-[#faf5eb] truncate">{CONFIG.audio.musicTitle}</p>
            <div className="flex items-end gap-[2px] h-3.5 shrink-0" aria-hidden="true">
              {[0, 0.15, 0.3].map((d, idx) => (
                <span
                  key={idx}
                  className="w-[2.5px] rounded-full bg-[#f6c96e]"
                  style={{
                    height: isMusicPlaying ? undefined : '4px',
                    animation: isMusicPlaying ? `eqBar 0.75s ease-in-out ${d}s infinite` : 'none',
                  }}
                />
              ))}
            </div>
          </div>
          <p className="text-[10px] text-[#fbe6ba]/75 truncate">{musicLabel}</p>
          <div className="mt-1 flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggle}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#f6c96e] text-[#071024] text-[10px] font-bold transition-transform active:scale-95"
            >
              {isMusicPlaying ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
              <span>{isMusicPlaying ? 'Pausa' : 'Play'}</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}