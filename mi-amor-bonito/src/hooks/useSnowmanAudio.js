import { useState, useRef, useCallback, useMemo, useEffect } from 'react';
import { CONFIG } from '../data/config';

export function useSnowmanAudio(showToast) {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicLabel, setMusicLabel] = useState(CONFIG.audio.musicSubtitle);

  const customAudioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const musicBoxTimerRef = useRef(null);
  const noteIdxRef = useRef(0);
  const isDuckedRef = useRef(false);

  const melodyNotes = useMemo(
    () => [
      392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0, 523.25,
      587.33, 523.25, 440.0, 392.0, 329.63, 392.0, 493.88, 440.0,
      392.0, 0, 587.33, 659.25, 783.99, 659.25, 587.33, 493.88,
      523.25, 493.88, 440.0, 392.0, 440.0, 0, 392.0, 0,
    ],
    []
  );

  // Cargar música real definida en CONFIG.audio.musicSrc si existe
  useEffect(() => {
    if (!CONFIG.audio.musicSrc) return;
    const audio = new Audio(CONFIG.audio.musicSrc);
    audio.loop = true;
    audio.volume = 0.72;
    audio.addEventListener('error', () => {
      customAudioRef.current = null;
    });
    customAudioRef.current = audio;

    return () => {
      audio.pause();
      customAudioRef.current = null;
    };
  }, []);

  const ensureAudioCtx = useCallback(() => {
    if (!audioCtxRef.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtxRef.current = new Ctx();
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const scheduleMusicBox = useCallback(() => {
    clearTimeout(musicBoxTimerRef.current);
    const playStep = () => {
      if (customAudioRef.current) return;
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      const freq = melodyNotes[noteIdxRef.current % melodyNotes.length];
      noteIdxRef.current += 1;
      if (freq > 0) {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        const peak = isDuckedRef.current ? 0.015 : 0.068;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(peak, now + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.92);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.96);
      }
      musicBoxTimerRef.current = setTimeout(playStep, 470);
    };
    playStep();
  }, [melodyNotes]);

  const setSilentDuck = useCallback((duck) => {
    isDuckedRef.current = duck;
    if (customAudioRef.current) {
      customAudioRef.current.volume = duck ? 0.14 : 0.72;
    }
  }, []);

  const startMusic = useCallback(() => {
    if (customAudioRef.current) {
      customAudioRef.current.volume = isDuckedRef.current ? 0.14 : 0.72;
      customAudioRef.current
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => {
          ensureAudioCtx();
          setIsMusicPlaying(true);
          scheduleMusicBox();
        });
      return;
    }
    ensureAudioCtx();
    setIsMusicPlaying(true);
    scheduleMusicBox();
  }, [ensureAudioCtx, scheduleMusicBox]);

  const toggleMusic = useCallback(() => {
    if (isMusicPlaying) {
      setIsMusicPlaying(false);
      clearTimeout(musicBoxTimerRef.current);
      if (customAudioRef.current) customAudioRef.current.pause();
    } else {
      startMusic();
    }
  }, [isMusicPlaying, startMusic]);

  const handleMusicUpload = useCallback(
    (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      clearTimeout(musicBoxTimerRef.current);
      if (customAudioRef.current) customAudioRef.current.pause();
      const audio = new Audio(URL.createObjectURL(file));
      audio.loop = true;
      audio.volume = isDuckedRef.current ? 0.14 : 0.72;
      customAudioRef.current = audio;
      setMusicLabel(file.name.replace(/\.[^/.]+$/, ''));
      audio
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
      showToast('Canción cargada en el vinilo ✨');
      e.target.value = '';
    },
    [showToast]
  );

  useEffect(() => {
    return () => {
      clearTimeout(musicBoxTimerRef.current);
      if (customAudioRef.current) customAudioRef.current.pause();
    };
  }, []);

  return {
    isMusicPlaying,
    musicLabel,
    startMusic,
    toggleMusic,
    handleMusicUpload,
    setSilentDuck,
    ensureAudioCtx,
  };
}
