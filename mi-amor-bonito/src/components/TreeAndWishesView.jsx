import { Check, Sparkles, X } from 'lucide-react';
import { CONFIG, MONTHS_DATA } from '../data/config';
import TabbyCat from './TabbyCat';

export default function TreeAndWishesView({
  openedMonths,
  onOpenMonth,
  onOpenBell,
  onOpenStar,
  onCatClick,
  wishes,
  wishText,
  setWishText,
  wishAuthor,
  setWishAuthor,
  wishColor,
  setWishColor,
  selectedWish,
  setSelectedWish,
  shootingStarActive,
  onAddWish,
  onDeleteWish,
}) {
  return (
    <section className="flex flex-col items-center text-center">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f6c96e]/10 border border-[#f6c96e]/35 text-[#fbe6ba] text-xs font-semibold mb-3">
        <span className="w-1.5 h-1.5 rounded-full bg-[#f6c96e] animate-pulse" />
        {CONFIG.dateLabel}
      </span>

      <h1 className="font-serif-title text-4xl sm:text-5xl md:text-6xl font-semibold text-[#faf5eb] leading-tight">
        Feliz 23 y Feliz Navidad,{' '}
        <span className="italic text-[#f6c96e]">{CONFIG.boyfriendName}</span>
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#faf5eb]/78 max-w-xl">
        Toca cada esfera para ver nuestras aventuras de este año!! :3
      </p>

      {/* Escenario integrado: Cielo de Deseos 2027 + Árbol + Michis */}
      <div className="relative w-full max-w-4xl mx-auto mt-4">
        {shootingStarActive && (
          <div
            className="absolute top-12 left-0 w-32 h-1 rounded-full bg-gradient-to-r from-transparent via-[#fbe6ba] to-white shadow-[0_0_18px_#f6c96e] pointer-events-none z-20"
            style={{ animation: 'shootStar 0.9s ease-out forwards' }}
          />
        )}

        {/* Estrellas de deseos alrededor del árbol */}
        <div className="absolute inset-0 pointer-events-none z-10 overflow-visible">
          {wishes.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => setSelectedWish(w)}
              style={{ left: `${w.x}%`, top: `${w.y}%` }}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 p-2.5 group focus:outline-none"
              aria-label="Ver deseo 2027 guardado"
            >
              <span
                className="block w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full transition-transform group-hover:scale-150"
                style={{
                  backgroundColor: w.color,
                  boxShadow: `0 0 14px ${w.color}, 0 0 28px ${w.color}`,
                }}
              />
            </button>
          ))}
        </div>

        {/* Árbol SVG + Luna y Zoe */}
        <div className="relative w-full max-w-[540px] mx-auto z-[5]">
          {/* Cascabel dorado cerquita del árbol, completo y sin recortes */}
          <button
            type="button"
            onClick={onOpenBell}
            aria-label="Abrir cascabel dorado"
            className="absolute top-4 left-8 sm:left-16 z-20 w-12 h-12 rounded-full glass-card border border-[#f6c96e]/50 flex items-center justify-center shadow-[0_8px_22px_rgba(0,0,0,0.45)] hover:scale-105 active:scale-95 transition-transform"
          >
            <span
              className="absolute inset-0 rounded-full border border-[#f6c96e]/40 pointer-events-none"
              style={{ animation: 'pulseRing 2.2s ease-out infinite' }}
            />
            <svg
              viewBox="0 0 48 48"
              className="w-7 h-7 overflow-visible"
              style={{ animation: 'gentleSway 3s ease-in-out infinite', transformOrigin: '24px 8px' }}
              aria-hidden="true"
            >
              <path d="M12,32 C12,18 16,12 24,12 C32,12 36,18 36,32 L40,37 L8,37 Z" fill="#f6c96e" stroke="#fff7df" strokeWidth="1.2" />
              <circle cx="24" cy="39" r="4" fill="#9a6e1e" />
              <path d="M19,12 C12,6 10,14 19,13 Z" fill="#c43b4d" />
              <path d="M29,12 C36,6 38,14 29,13 Z" fill="#c43b4d" />
            </svg>
          </button>

          <svg viewBox="0 0 520 620" className="w-full h-auto drop-shadow-[0_24px_45px_rgba(0,0,0,0.5)] select-none">
            <defs>
              <linearGradient id="p1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2c7b59" /><stop offset="100%" stopColor="#133d2c" />
              </linearGradient>
              <linearGradient id="p2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#246c4e" /><stop offset="100%" stopColor="#0f3324" />
              </linearGradient>
              <linearGradient id="p3" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1f5e44" /><stop offset="100%" stopColor="#0b281c" />
              </linearGradient>
              <linearGradient id="gGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff0c4" /><stop offset="50%" stopColor="#f6c96e" /><stop offset="100%" stopColor="#b88428" />
              </linearGradient>
              <radialGradient id="sGloss" cx="32%" cy="28%" r="65%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.68)" />
                <stop offset="38%" stopColor="rgba(255,255,255,0.1)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.34)" />
              </radialGradient>
            </defs>

            <ellipse cx="260" cy="576" rx="225" ry="28" fill="rgba(250,245,235,0.18)" />
            <rect x="235" y="502" width="50" height="70" rx="6" fill="#4f2f1c" />

            <path d="M260,315 C200,385 110,455 58,498 C128,512 195,512 260,518 C325,512 392,512 462,498 C410,455 320,385 260,315 Z" fill="url(#p3)" />
            <path d="M260,225 C205,288 130,352 84,394 C142,406 200,406 260,412 C320,406 378,406 436,394 C390,352 315,288 260,225 Z" fill="url(#p2)" />
            <path d="M260,145 C215,198 152,254 114,292 C164,302 212,302 260,308 C308,302 356,302 406,292 C368,254 305,198 260,145 Z" fill="url(#p1)" />
            <path d="M260,68 C228,112 182,162 152,196 C190,204 225,206 260,210 C295,206 330,204 368,196 C338,162 292,112 260,68 Z" fill="url(#p1)" />

            <path d="M180,175 Q260,214 340,175" fill="none" stroke="url(#gGold)" strokeWidth="2.8" opacity="0.82" />
            <path d="M140,268 Q260,316 380,268" fill="none" stroke="url(#gGold)" strokeWidth="3.2" opacity="0.82" />
            <path d="M108,365 Q260,422 412,365" fill="none" stroke="url(#gGold)" strokeWidth="3.4" opacity="0.8" />
            <path d="M84,466 Q260,524 436,466" fill="none" stroke="url(#gGold)" strokeWidth="3.4" opacity="0.72" />

            {MONTHS_DATA.map((m, idx) => {
              const visited = openedMonths.has(idx);
              return (
                <g
                  key={m.id}
                  className="cursor-pointer transition-transform hover:scale-110"
                  style={{ transformOrigin: `${m.cx}px ${m.cy}px` }}
                  onClick={() => onOpenMonth(idx)}
                >
                  <line x1={m.cx} y1={m.cy - m.r - 7} x2={m.cx} y2={m.cy - m.r} stroke="#f6c96e" strokeWidth="1.4" />
                  <rect x={m.cx - 4.5} y={m.cy - m.r - 3} width="9" height="5" rx="1.5" fill="url(#gGold)" />
                  <circle cx={m.cx} cy={m.cy} r={m.r} fill={m.color} stroke={visited ? '#fff3c4' : 'rgba(255,255,255,0.28)'} strokeWidth={visited ? '2' : '1'} />
                  <circle cx={m.cx} cy={m.cy} r={m.r} fill="url(#sGloss)" />
                  <text x={m.cx} y={m.cy + 3.8} textAnchor="middle" fill="#fffdf8" fontSize="10.5" fontWeight="700">
                    {m.short}
                  </text>
                  {visited && (
                    <g>
                      <circle cx={m.cx + m.r * 0.7} cy={m.cy - m.r * 0.7} r="6.2" fill="#f6c96e" stroke="#071024" strokeWidth="1" />
                      <text x={m.cx + m.r * 0.7} y={m.cy - m.r * 0.7 + 3} textAnchor="middle" fill="#071024" fontSize="8" fontWeight="900">✓</text>
                    </g>
                  )}
                </g>
              );
            })}

            <g transform="translate(36, 514)">
              <rect x="0" y="14" width="58" height="44" rx="5" fill="#9a2638" stroke="#f6c96e" strokeWidth="1" />
              <rect x="24" y="14" width="9" height="44" fill="url(#gGold)" />
              <rect x="-3" y="6" width="64" height="10" rx="3" fill="#c43b4d" />
            </g>
            <g transform="translate(426, 512)">
              <rect x="0" y="16" width="60" height="46" rx="5" fill="#1b3e73" stroke="#f6c96e" strokeWidth="1" />
              <rect x="26" y="16" width="9" height="46" fill="url(#gGold)" />
              <rect x="-3" y="8" width="66" height="10" rx="3" fill="#28569c" />
            </g>

            <g
              className="cursor-pointer hover:scale-110 transition-transform"
              style={{ transformOrigin: '260px 56px' }}
              onClick={onOpenStar}
            >
              <polygon points="260,16 271,44 301,45 277,63 285,92 260,75 235,92 243,63 219,45 249,44" fill="url(#gGold)" stroke="#fff7df" strokeWidth="1.2" />
              <circle cx="260" cy="56" r="6" fill="#fff9e8" />
            </g>
          </svg>

          <div className="absolute bottom-[4%] left-1/2 -translate-x-1/2 flex items-end justify-center gap-6 sm:gap-10 w-full pointer-events-none">
            <button
              type="button"
              onClick={(e) => onCatClick('luna', e)}
              className="pointer-events-auto group flex flex-col items-center focus:outline-none transition-transform hover:-translate-y-1.5 active:scale-95"
              aria-label="Gatita Luna"
            >
              <TabbyCat collarColor={CONFIG.cats.luna.collarColor} mirror={false} idSuffix="tree-luna" className="w-20 sm:w-24 h-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]" />
              <span className="mt-0.5 px-3 py-0.5 rounded-full text-[11px] font-bold bg-[#e8a8be] text-[#2b1020] shadow-md group-hover:scale-105 transition-transform">
                Luna
              </span>
            </button>

            <button
              type="button"
              onClick={(e) => onCatClick('zoe', e)}
              className="pointer-events-auto group flex flex-col items-center focus:outline-none transition-transform hover:-translate-y-1.5 active:scale-95"
              aria-label="Gatita Zoe"
            >
              <TabbyCat collarColor={CONFIG.cats.zoe.collarColor} mirror={true} idSuffix="tree-zoe" className="w-20 sm:w-24 h-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]" />
              <span className="mt-0.5 px-3 py-0.5 rounded-full text-[11px] font-bold bg-[#e8a8be] text-[#2b1020] shadow-md group-hover:scale-105 transition-transform">
                Zoe
              </span>
            </button>
          </div>
        </div>

        {/* Popover al tocar cualquier estrella */}
        {selectedWish && (
          <div className="mt-4 max-w-md mx-auto glass-card rounded-2xl p-4 border-[#f6c96e]/45 text-left">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <span className="w-3 h-3 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: selectedWish.color, boxShadow: `0 0 10px ${selectedWish.color}` }} />
                <p className="text-sm text-[#faf5eb] font-medium leading-relaxed">“{selectedWish.text}”</p>
              </div>
              <button type="button" onClick={() => setSelectedWish(null)} className="text-[#faf5eb]/60 hover:text-white shrink-0" aria-label="Cerrar deseo">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-2 pl-5 flex items-center justify-between gap-2">
              <p className="text-[11px] text-[#fbe6ba]/80">{selectedWish.author} · {selectedWish.date}</p>
              <button
                type="button"
                onClick={() => onDeleteWish(selectedWish.id)}
                className="text-[11px] font-semibold text-rose-300/80 hover:text-rose-200 transition-colors"
              >
                Eliminar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Indicadores */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-[#f6c96e]/30 text-xs sm:text-sm font-semibold">
          <Check className="w-3.5 h-3.5 text-[#f6c96e]" />
          {openedMonths.size} / 12 meses abiertos
        </span>
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-[#f6c96e]/30 text-xs sm:text-sm font-semibold text-[#fbe6ba]">
          <Sparkles className="w-3.5 h-3.5 text-[#f6c96e]" />
          {wishes.length} {wishes.length === 1 ? 'deseo' : 'deseos'} en el cielo
        </span>
      </div>

      {/* Formulario integrado de Deseos 2027 */}
      <form onSubmit={onAddWish} className="glass-card w-full max-w-2xl mt-7 rounded-3xl p-5 sm:p-6 text-left space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#f6c96e] font-bold">Nuestro cielo estrellado ✨</span>
            <h2 className="font-serif-title text-2xl sm:text-3xl text-[#faf5eb] leading-tight">
              Deseos para el <span className="italic text-[#f6c96e]">2027</span>
            </h2>
          </div>
          <p className="text-[11px] text-[#faf5eb]/65">Toca las estrellitas ugu ✨</p>
        </div>

        <textarea
          rows={2}
          maxLength={160}
          required
          value={wishText}
          onChange={(e) => setWishText(e.target.value)}
          placeholder="Escribe un deseo o plan para nuestro 2027 :3"
          className="w-full rounded-2xl bg-[#071024]/80 border border-[#f6c96e]/35 px-4 py-3 text-sm text-[#faf5eb] placeholder:text-[#faf5eb]/40 focus:outline-none focus:border-[#f6c96e] resize-none"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-[#faf5eb]/70 font-medium">De:</span>
              <div className="inline-flex items-center gap-1 bg-[#071024]/75 p-1 rounded-full border border-[#f6c96e]/25">
                {CONFIG.wishAuthors.map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setWishAuthor(name)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                      wishAuthor === name ? 'bg-[#f6c96e] text-[#071024]' : 'text-[#faf5eb]/70 hover:text-[#faf5eb]'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-[#faf5eb]/70 font-medium">Color:</span>
              {CONFIG.wishColors.map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => setWishColor(col)}
                  className={`w-6 h-6 rounded-full transition-transform ${
                    wishColor === col ? 'scale-125 ring-2 ring-white' : 'opacity-75 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: col }}
                  aria-label={`Color ${col}`}
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#f6c96e] to-[#fbe6ba] text-[#071024] font-bold text-sm hover:scale-105 active:scale-95 transition-transform"
          >
            <Sparkles className="w-4 h-4" />
            <span>Lanzar al cielo</span>
          </button>
        </div>

        <div className="pt-2 flex flex-wrap gap-2">
          {wishes.map((w, i) => (
            <div
              key={w.id}
              className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-[#faf5eb]/85 transition-colors max-w-[220px]"
            >
              <button
                type="button"
                onClick={() => setSelectedWish(w)}
                className="inline-flex items-center gap-1.5 min-w-0 flex-1 text-left"
              >
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: w.color }} />
                <span className="truncate">{w.author || `Deseo ${i + 1}`}: {w.text}</span>
              </button>
              <button
                type="button"
                onClick={() => onDeleteWish(w.id)}
                className="p-0.5 rounded-full text-[#faf5eb]/45 hover:text-rose-300 hover:bg-white/10 transition-colors shrink-0"
                aria-label="Eliminar deseo"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </form>
    </section>
  );
}