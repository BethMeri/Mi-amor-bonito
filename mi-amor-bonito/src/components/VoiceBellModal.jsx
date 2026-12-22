import { useEffect, useRef, useState } from 'react';
import { Bell, Pause, Play, X } from 'lucide-react';
import { CONFIG } from '../data/config';

export default function VoiceBellModal({ open, onClose, setSilentDuck, ensureAudioCtx, showToast }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!open) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      setIsPlaying(false);
      setProgress(0);
      setSilentDuck?.(false);
    }
  }, [open, setSilentDuck]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setSilentDuck?.(false);
    };
  }, [setSilentDuck]);

  if (!open) return null;

  const handleTogglePlay = async () => {
    ensureAudioCtx?.();
    const src = CONFIG.audio.voiceNoteSrc;

    if (!src) {
      showToast?.('Aún no hay una nota de voz configurada');
      return;
    }

    if (!audioRef.current) {
      const audio = new Audio(src);
      audio.addEventListener('timeupdate', () => {
        if (!audio.duration) return;
        setProgress((audio.currentTime / audio.duration) * 100);
      });
      audio.addEventListener('ended', () => {
        setIsPlaying(false);
        setProgress(0);
        setSilentDuck?.(false);
      });
      audioRef.current = audio;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      setSilentDuck?.(false);
    } else {
      try {
        setSilentDuck?.(true);
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setSilentDuck?.(false);
        showToast?.('No se pudo reproducir el audio');
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="glass-card relative w-full max-w-sm rounded-3xl p-7 text-center">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
          aria-label="Cerrar"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-12 h-12 rounded-full border border-[#f6c96e]/50 bg-[#f6c96e]/10 flex items-center justify-center mx-auto mb-3">
          <Bell className="w-5 h-5 text-[#f6c96e]" />
        </div>

        <h3 className="font-serif-title text-3xl text-[#faf5eb] mt-1">
          Tengo algo que decirte...
        </h3>
        <p className="text-xs text-[#faf5eb]/75 mt-1">
          Dale play cuando quieras escucharme.
        </p>

        {/* Barras decorativas */}
        <div className="flex items-center justify-center gap-1.5 my-6 h-5" aria-hidden="true">
          {[0, 0.12, 0.24, 0.36, 0.24, 0.12, 0].map((d, idx) => (
            <span
              key={idx}
              className="w-1.5 rounded-full bg-[#f6c96e]"
              style={{
                height: isPlaying ? '18px' : '6px',
                animation: isPlaying ? `eqBar 0.8s ease-in-out ${d}s infinite` : 'none',
              }}
            />
          ))}
        </div>

        {/* Barra de progreso */}
        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mb-5">
          <div
            className="h-full bg-[#f6c96e] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Solo botón Reproducir / Pausar */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#f6c96e] text-[#071024] text-sm font-bold hover:scale-105 active:scale-95 transition-transform"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}