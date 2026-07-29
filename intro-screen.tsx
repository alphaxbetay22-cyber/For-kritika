'use client';

import { useState, useCallback } from 'react';

interface Burst {
  id: number;
  x: number;
  y: number;
  rotate: number;
  delay: number;
  scale: number;
}

export function IntroScreen({ onEnter }: { onEnter: () => void }) {
  const [taps, setTaps] = useState(0);
  const [bursting, setBursting] = useState(false);
  const [bursts, setBursts] = useState<Burst[]>([]);

  const handleTap = useCallback(() => {
    if (bursting) return;
    const next = taps + 1;
    setTaps(next);
    if (next >= 3) {
      setBursting(true);
      const newBursts: Burst[] = Array.from({ length: 60 }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 600,
        y: (Math.random() - 0.5) * 600,
        rotate: Math.random() * 360,
        delay: Math.random() * 300,
        scale: 0.5 + Math.random() * 1.2,
      }));
      setBursts(newBursts);
      setTimeout(onEnter, 1400);
    }
  }, [taps, bursting, onEnter]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden">
      {/* Soft pink gradient + floating hearts/stars */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-rose-100 via-pink-50 to-fuchsia-100" />
        {FLOATERS.map((f) => (
          <span
            key={f.id}
            className={`absolute ${f.type === 'heart' ? 'text-rose-300' : 'text-amber-200'} animate-float${f.slow ? '-slow' : ''}`}
            style={{ left: `${f.x}%`, top: `${f.y}%`, fontSize: f.size, animationDelay: `${f.delay}s`, opacity: 0.6 }}
          >
            {f.type === 'heart' ? HEART_SVG : '★'}
          </span>
        ))}
      </div>

      {/* Center heart */}
      <div className="relative flex flex-col items-center">
        <button
          onClick={handleTap}
          aria-label="Touch my heart"
          className="relative flex items-center justify-center transition-transform"
          style={{ transform: `scale(${1 + taps * 0.12})` }}
        >
          {!bursting && (
            <>
              <span className="absolute h-40 w-40 rounded-full bg-rose-400/30 blur-2xl animate-pulse-soft" />
              <span className="absolute h-40 w-40 rounded-full animate-pulse-ring" />
            </>
          )}
          <HeartSVG
            className={`h-40 w-40 transition-all duration-300 ${bursting ? 'scale-150 opacity-0' : 'glow-heart animate-beat'}`}
            fill="url(#heartGrad)"
          />
          <svg width="0" height="0" className="absolute">
            <defs>
              <linearGradient id="heartGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fb7185" />
                <stop offset="100%" stopColor="#e11d48" />
              </linearGradient>
            </defs>
          </svg>
        </button>

        {bursting &&
          bursts.map((b) => (
            <span
              key={b.id}
              className="absolute left-1/2 top-1/2 animate-burst"
              style={{
                transform: `translate(${b.x}px, ${b.y}px) scale(${b.scale}) rotate(${b.rotate}deg)`,
                animationDelay: `${b.delay}ms`,
              }}
            >
              <HeartSVG className="h-6 w-6 text-rose-400 drop-shadow-[0_0_8px_rgba(244,63,94,0.6)]" />
            </span>
          ))}

        <p className="mt-10 font-script text-3xl text-rose-500 animate-pulse-soft sm:text-4xl">
          Touch my heart, Kritika
          <span className="text-rose-400"> ❤️</span>
        </p>
        <p className="mt-3 text-sm text-rose-400/70">
          {taps < 3 ? `${3 - taps} more ${taps === 2 ? 'tap' : 'taps'}...` : ''}
        </p>
      </div>
    </div>
  );
}

const HEART_SVG = '❤️';

function HeartSVG({ className = '', fill = 'currentColor' }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={fill} aria-hidden>
      <path d="M12 21s-6.7-4.35-9.5-8.5C.5 9.5 2 5.5 5.5 5.5c2 0 3.5 1.2 4.5 2.7C11 6.7 12.5 5.5 14.5 5.5 18 5.5 19.5 9.5 17.5 12.5 14.7 16.65 12 21 12 21z" />
    </svg>
  );
}

const FLOATERS = [
  { id: 1, x: 10, y: 15, size: '24px', type: 'heart', delay: 0, slow: false },
  { id: 2, x: 85, y: 20, size: '20px', type: 'star', delay: 1, slow: true },
  { id: 3, x: 20, y: 70, size: '28px', type: 'heart', delay: 2, slow: false },
  { id: 4, x: 75, y: 75, size: '18px', type: 'star', delay: 0.5, slow: false },
  { id: 5, x: 50, y: 10, size: '16px', type: 'star', delay: 1.5, slow: true },
  { id: 6, x: 90, y: 50, size: '26px', type: 'heart', delay: 2.5, slow: false },
  { id: 7, x: 5, y: 45, size: '22px', type: 'heart', delay: 3, slow: true },
  { id: 8, x: 60, y: 85, size: '20px', type: 'star', delay: 1.8, slow: false },
  { id: 9, x: 35, y: 40, size: '16px', type: 'star', delay: 0.8, slow: true },
  { id: 10, x: 70, y: 35, size: '24px', type: 'heart', delay: 2.2, slow: false },
];
