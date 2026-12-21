import { Music, Pause, Play } from 'lucide-react';
import { CONFIG } from '../data/config';

export default function MusicPlayerWidget({ isMusicPlaying, musicLabel, onToggle, onUpload }) {
  return (
    <aside className="fixed bottom-20 right-4 sm:bottom-4 sm:right-4 z-40 glass-card rounded-2xl p-2.5 flex items-center gap-2.5 max-w-[240px]">
      <button
        type="button"
        onClick={onToggle}
        aria-label="Reproducir o pausar música"
        className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center border border-white/15 vinyl-spin ${
          isMusicPlaying ? '' : '[animation-play-state:paused]'
        }`}
      >
        <span className="w-5 h-5 rounded-full bg-[#f6c96e] flex items-center justify-center">
          <Music className="w-2.5 h-2.5 text-[#071024]" />
        </span>
      </button>

      <div className="min-w-0 pr-1">
        <div className="flex items-center gap-1.5">
          <p className="text-xs font-bold text-[#faf5eb] truncate">{CONFIG.audio.musicTitle}</p>
          <div className="flex items-end gap-[2px] h-3.5">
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
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#f6c96e] text-[#071024] text-[10px] font-bold"
          >
            {isMusicPlaying ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
            <span>{isMusicPlaying ? 'Pausa' : 'Play'}</span>
          </button>
          <label className="px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-[10px] font-semibold cursor-pointer">
            MP3
            <input type="file" accept="audio/*" className="hidden" onChange={onUpload} />
          </label>
        </div>
      </div>
    </aside>
  );
}
