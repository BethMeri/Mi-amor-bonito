import { Gift, Heart, RotateCcw, SkipForward } from 'lucide-react';
import { CONFIG, LETTER_PARAGRAPHS } from '../data/config';

export default function LetterView({
  letterOpened,
  typedParagraphs,
  typingDone,
  onOpenLetter,
  onShowFull,
  onReplay,
}) {
  return (
    <section className="max-w-3xl mx-auto">
      <div className="text-center mb-6">
        <span className="text-xs uppercase tracking-[0.22em] text-[#f6c96e] font-bold">Desde mi corazoncito 💗</span>
        <h2 className="font-serif-title text-4xl sm:text-5xl font-semibold text-[#faf5eb] mt-1">
          Cartita para <span className="italic text-[#f6c96e]">mi niño engreído ugu</span>
        </h2>
      </div>

      {!letterOpened ? (
        <div className="rounded-3xl p-8 sm:p-12 text-center bg-gradient-to-b from-[#faf3e6] to-[#efe3cc] text-[#2c221b] border-2 border-[#f6c96e]/70 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
          <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#f6c96e] to-[#c48d2b] flex items-center justify-center shadow-lg mb-5">
            <Heart className="w-8 h-8 text-[#071024] fill-[#071024]" />
          </div>
          <p className="font-serif-title italic text-2xl sm:text-3xl font-semibold">Para: {CONFIG.boyfriendName}</p>
          <p className="text-sm text-[#574537] mt-2 max-w-md mx-auto">
            Una cartita para mi amor bonito ugu, te amo muchísimo y gracias estar aquí y hacerme feli 💕
          </p>
          <button
            type="button"
            onClick={onOpenLetter}
            className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#071024] text-[#fbe6ba] font-bold text-sm hover:scale-105 active:scale-95 transition-transform shadow-lg"
          >
            <Gift className="w-4 h-4 text-[#f6c96e]" />
            <span>Abrir mi cartita :3</span>
          </button>
        </div>
      ) : (
        <div className="glass-card rounded-3xl p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f6c96e]/25 pb-4 mb-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#f6c96e] font-bold">
                {CONFIG.dateLabel}
              </p>
              <h3 className="font-serif-title text-3xl text-[#faf5eb] mt-0.5">
                {CONFIG.boyfriendName.charAt(0).toUpperCase() + CONFIG.boyfriendName.slice(1)},
              </h3>
            </div>
            <div className="flex items-center gap-2">
              {!typingDone && (
                <button
                  type="button"
                  onClick={onShowFull}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#f6c96e]/20 border border-[#f6c96e]/35 text-xs text-[#fbe6ba] font-semibold"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                  <span>Mostrar cartita completa</span>
                </button>
              )}
              <button
                type="button"
                onClick={onReplay}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs text-[#faf5eb] font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Repetir</span>
              </button>
            </div>
          </div>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#faf5eb]/90 min-h-[240px]">
            {typedParagraphs.map((txt, idx) => {
              const isSignOff = idx === LETTER_PARAGRAPHS.length - 1;
              return (
                <p
                  key={idx}
                  className={`whitespace-pre-line ${
                    isSignOff
                      ? 'text-left font-serif-title italic text-xl sm:text-2xl text-[#fbe6ba] pt-2'
                      : 'text-justify hyphens-none'
                  }`}
                >
                  {txt}
                  {!typingDone && idx === typedParagraphs.length - 1 && (
                    <span className="inline-block w-0.5 h-4 bg-[#f6c96e] ml-0.5 align-middle animate-pulse" />
                  )}
                </p>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}