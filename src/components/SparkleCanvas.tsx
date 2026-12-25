import { useEffect } from 'react';

const SPARKLE_COLORS = ['#f97316', '#facc15', '#38bdf8', '#4ade80', '#a78bfa', '#fb7185'];

export function SparkleCanvas() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      // Show subtle joyful sparkle burst on tactile clicks
      const count = target.closest('button, a') ? 8 : 5;
      const x = event.clientX;
      const y = event.clientY;

      for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.className = 'sparkle-particle';
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const distance = 22 + Math.random() * 28;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;
        const size = 6 + Math.random() * 6;
        const color = SPARKLE_COLORS[i % SPARKLE_COLORS.length];

        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.backgroundColor = color;
        el.style.borderRadius = i % 2 === 0 ? '9999px' : '2px';
        el.style.setProperty('--dx', `${dx}px`);
        el.style.setProperty('--dy', `${dy}px`);

        document.body.appendChild(el);
        window.setTimeout(() => el.remove(), 660);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return null;
}
