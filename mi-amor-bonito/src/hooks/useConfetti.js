import { useRef, useCallback } from 'react';

export function useConfetti() {
  const confettiRef = useRef([]);

  const burstConfetti = useCallback((count = 75) => {
    const palette = ['#f6c96e', '#fbe6ba', '#e8a8be', '#9fd0f0', '#fff7df'];
    for (let i = 0; i < count; i++) {
      confettiRef.current.push({
        x: Math.random() * window.innerWidth,
        y: -15 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 2.8,
        vy: Math.random() * 3.0 + 1.6,
        r: Math.random() * 5.5 + 3.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
        color: palette[i % palette.length],
        alpha: 1,
      });
    }
  }, []);

  return { confettiRef, burstConfetti };
}
