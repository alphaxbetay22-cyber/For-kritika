'use client';

import { useEffect, useState } from 'react';

interface Petal {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  emoji: string;
  drift: number;
}

const EMOJIS = ['❤️', '🌸', '🌹', '✨', '💕'];

export function PetalsOverlay({ active }: { active: boolean }) {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    if (!active) return;
    const spawn = () => {
      const id = Date.now() + Math.random();
      const petal: Petal = {
        id,
        left: Math.random() * 100,
        delay: 0,
        duration: 6 + Math.random() * 6,
        size: 14 + Math.random() * 18,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        drift: (Math.random() - 0.5) * 200,
      };
      setPetals((p) => [...p.slice(-40), petal]);
    };
    spawn();
    const interval = setInterval(spawn, 500);
    return () => clearInterval(interval);
  }, [active]);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute top-[-40px] animate-fall"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            transform: `translateX(${p.drift}px)`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
