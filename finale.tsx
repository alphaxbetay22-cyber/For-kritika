'use client';

import { useEffect, useState } from 'react';
import { FINALE_TEXT } from '@/lib/love-content';
import { Heart, RotateCcw } from 'lucide-react';

interface Firework {
  id: number;
  x: number;
  y: number;
  color: string;
  delay: number;
}

const FIREWORK_COLORS = ['#fb7185', '#f43f5e', '#ec4899', '#f472b6', '#fda4af', '#fbbf24', '#fcd34d'];

export function Finale({ onReplay }: { onReplay: () => void }) {
  const [fireworks, setFireworks] = useState<Firework[]>([]);
  const [hearts, setHearts] = useState<number[]>([]);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // spawn fireworks
    const spawn = () => {
      const fw: Firework = {
        id: Date.now() + Math.random(),
        x: 10 + Math.random() * 80,
        y: 15 + Math.random() * 50,
        color: FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
        delay: 0,
      };
      setFireworks((f) => [...f.slice(-12), fw]);
    };
    spawn();
    const fwInterval = setInterval(spawn, 600);

    // spawn floating hearts
    const heartInterval = setInterval(() => {
      setHearts((h) => [...h.slice(-30), Date.now() + Math.random()]);
    }, 300);

    const textTimer = setTimeout(() => setShowText(true), 1200);

    return () => {
      clearInterval(fwInterval);
      clearInterval(heartInterval);
      clearTimeout(textTimer);
    };
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-20">
      {/* Night-sky gradient */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-b from-rose-950 via-pink-900 to-fuchsia-950" />

      {/* Fireworks */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        {fireworks.map((fw) => (
          <div
            key={fw.id}
            className="absolute animate-firework"
            style={{ left: `${fw.x}%`, top: `${fw.y}%` }}
          >
            <FireworkBurst color={fw.color} />
          </div>
        ))}
      </div>

      {/* Floating hearts */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {hearts.map((h) => (
          <span
            key={h}
            className="absolute bottom-0 animate-rise text-2xl"
            style={{ left: `${Math.random() * 100}%`, animationDuration: `${4 + Math.random() * 3}s` }}
          >
            {'❤️'}
          </span>
        ))}
      </div>

      {/* Ayush kneeling with bouquet */}
      <div className="relative mb-8 flex flex-col items-center">
        <KneelingAyush />
      </div>

      {/* Final message */}
      {showText && (
        <div className="relative max-w-2xl text-center animate-fade-up">
          <h1 className="font-script text-5xl font-bold text-rose-200 drop-shadow-[0_0_20px_rgba(251,113,133,0.5)] sm:text-6xl">
            Kritika
          </h1>
          <p className="mt-6 whitespace-pre-line font-display text-lg leading-relaxed text-rose-100/90 text-pretty sm:text-xl">
            {FINALE_TEXT}
          </p>
          <p className="mt-8 font-script text-2xl text-rose-300 sm:text-3xl">
            {'❤️ Forever Yours,'}
          </p>
          <p className="font-script text-3xl font-bold text-rose-200 sm:text-4xl">Ayush</p>

          <button
            onClick={onReplay}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-rose-500 px-7 py-3.5 font-medium text-white shadow-[0_0_30px_-4px_rgba(244,63,94,0.7)] transition-all hover:scale-105 hover:bg-rose-400 active:scale-95"
          >
            <RotateCcw className="h-4 w-4" />
            Replay Our Love Story {'❤️'}
          </button>
        </div>
      )}
    </section>
  );
}

function FireworkBurst({ color }: { color: string }) {
  const rays = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <div className="relative h-24 w-24">
      {rays.map((deg) => (
        <span
          key={deg}
          className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full"
          style={{
            background: color,
            boxShadow: `0 0 8px ${color}`,
            transform: `rotate(${deg}deg) translateY(-40px)`,
          }}
        />
      ))}
      <span
        className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: color, boxShadow: `0 0 16px ${color}` }}
      />
    </div>
  );
}

function KneelingAyush() {
  return (
    <div className="flex flex-col items-center animate-bounce-in">
      <svg viewBox="0 0 80 100" className="h-28 w-24" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round">
        {/* head */}
        <circle cx="40" cy="14" r="9" fill="#94a3b8" stroke="#1e293b" />
        {/* body leaning forward (kneeling) */}
        <line x1="40" y1="23" x2="40" y2="55" />
        {/* arm holding bouquet up */}
        <line x1="40" y1="30" x2="58" y2="22" />
        <line x1="40" y1="30" x2="28" y2="42" />
        {/* kneeling legs */}
        <line x1="40" y1="55" x2="55" y2="78" />
        <line x1="40" y1="55" x2="30" y2="78" />
        <line x1="30" y1="78" x2="50" y2="78" />
      </svg>
      {/* bouquet */}
      <span className="-mt-20 ml-10 text-4xl animate-pulse-soft">{'💐'}</span>
      <span className="mt-3 rounded-full bg-rose-500/90 px-3 py-1 text-xs font-semibold text-white shadow">
        Ayush
      </span>
      <span className="mt-2 flex items-center gap-1 text-rose-200">
        <Heart className="h-3 w-3 fill-current" /> For you, Kritika
      </span>
    </div>
  );
}
