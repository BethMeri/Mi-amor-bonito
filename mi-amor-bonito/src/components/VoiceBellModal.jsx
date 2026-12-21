import { useState, useRef, useCallback, useEffect } from 'react';
import { Bell, Pause, Play, Upload, X } from 'lucide-react';
import { CONFIG } from '../data/config';

export default function VoiceBellModal({ open, onClose, setSilentDuck, ensureAudioCtx, showToast }) {
  const [isVoicePlaying, setIsVoicePlaying] = useState(false);
  const [voiceProgress, setVoiceProgress] = useState(0);
  const [voiceFileName, setVoiceFileName] = useState('');
  const voiceAudioRef = useRef(null);
  const voiceSimTimerRef = useRef(null);

  useEffect(() => {
    if (!CONFIG.audio.voiceNoteSrc) return;
    const audio = new Audio(CONFIG.audio.voiceNoteSrc);
    audio.addEventListener('error', () => {
      voiceAudioRef.current = null;
    });
    voiceAudioRef.current = audio;
    return () => audio.pause();
  }, []);

  const stopVoiceNote = useCallback(() => {
    setIsVoicePlaying(false);
    setVoiceProgress(0);
    clearInterval(voiceSimTimerRef.current);
    if (voiceAudioRef.current) {
      voiceAudioRef.current.pause();
      voiceAudioRef.current.currentTime = 0;
    }
    setSilentDuck(false);
  }, [setSilentDuck]);

  useEffect(() => {
    return () => clearInterval(voiceSimTimerRef.current);
  }, []);

  if (!open) return null;

  const toggleVoiceNote = () => {
    if (isVoicePlaying) {
      stopVoiceNote();
      return;
    }
    setIsVoicePlaying(true);
    setSilentDuck(true);

    if (voiceAudioRef.current) {
      voiceAudioRef.current.ontimeupdate = () => {
        if (voiceAudioRef.current?.duration) {
          setVoiceProgress((voiceAudioRef.current.currentTime / voiceAudioRef.current.duration) * 100);
        }
      };
      voiceAudioRef.current.onended = () => stopVoiceNote();
      voiceAudioRef.current.play().catch(() => stopVoiceNote());
    } else {
      const ctx = ensureAudioCtx();
      if (ctx) {
        [523.25, 659.25, 783.99, 880.0, 783.99].forEach((freq, idx) => {
          const now = ctx.currentTime + idx * 0.45;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.08, now + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.7);
        });
      }
      let p = 0;
      clearInterval(voiceSimTimerRef.current);
      voiceSimTimerRef.current = setInterval(() => {
        p += 3.5;
        if (p >= 100) stopVoiceNote();
        else setVoiceProgress(p);
      }, 100);
    }
  };

  const handleVoiceUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopVoiceNote();
    voiceAudioRef.current = new Audio(URL.createObjectURL(file));
    setVoiceFileName(file.name);
    showToast('Audio listo para reproducir 💛');
    e.target.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="glass-card relative w-full max-w-md rounded-3xl p-7 text-center">
        <button
          type="button"
          onClick={() => {
            stopVoiceNote();
            onClose();
          }}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
          aria-label="Cerrar"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 mx-auto rounded-full bg-[#f6c96e]/15 border border-[#f6c96e]/40 flex items-center justify-center mb-3">
          <Bell className="w-6 h-6 text-[#f6c96e]" />
        </div>
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#f6c96e] font-bold">
          Cascabel dorado
        </span>
        <h3 className="font-serif-title text-3xl text-[#faf5eb] mt-1">
          Tengo algo que decirte…
        </h3>
        <p className="text-sm text-[#faf5eb]/75 mt-1">
          Dale play cuando quieras escucharme.
        </p>

        <div className="my-6 h-12 flex items-center justify-center gap-1.5">
          {[0.05, 0.2, 0.1, 0.3, 0.15, 0.25, 0.08].map((delay, idx) => (
            <span
              key={idx}
              className="w-1.5 rounded-full bg-gradient-to-b from-[#fbe6ba] to-[#f6c96e]"
              style={{
                height: isVoicePlaying ? undefined : '10px',
                animation: isVoicePlaying ? `voiceWave 0.72s ease-in-out ${delay}s infinite` : 'none',
              }}
            />
          ))}
        </div>

        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mb-5">
          <div className="h-full bg-[#f6c96e] transition-all duration-150" style={{ width: `${voiceProgress}%` }} />
        </div>

        {voiceFileName && (
          <p className="text-[11px] text-[#fbe6ba]/80 mb-3 truncate">{voiceFileName}</p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={toggleVoiceNote}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#f6c96e] to-[#fbe6ba] text-[#071024] font-bold text-sm"
          >
            {isVoicePlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isVoicePlaying ? 'Pausar' : 'Reproducir'}</span>
          </button>
          <label className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-[#f6c96e]/30 text-[#fbe6ba] text-xs font-semibold cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>Probar mi audio</span>
            <input type="file" accept="audio/*" className="hidden" onChange={handleVoiceUpload} />
          </label>
        </div>
      </div>
    </div>
  );
}
