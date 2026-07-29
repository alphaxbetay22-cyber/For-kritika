'use client';

import { useEffect, useRef, useState } from 'react';
import { LOVE_LETTERS } from '@/lib/love-content';
import { useReveal } from '@/hooks/use-reveal';

export function LoveLetters() {
  const [visibleCount, setVisibleCount] = useState(0);
  const { ref, visible } = useReveal();
  const triggeredRef = useRef(false);

  useEffect(() => {
    if (!visible || triggeredRef.current) return;
    triggeredRef.current = true;
    LOVE_LETTERS.forEach((_, i) => {
      setTimeout(() => setVisibleCount((c) => Math.max(c, i + 1)), i * 1400);
    });
  }, [visible]);

  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <div ref={ref as React.RefObject<HTMLDivElement>} className={`text-center ${visible ? 'is-visible' : ''}`}>
        <h2 className="font-display text-3xl font-semibold text-rose-600 sm:text-4xl reveal is-visible">
          Love Letters <span className="text-rose-400">for You</span>
        </h2>
        <p className="mt-3 text-rose-900/60 reveal is-visible" style={{ transitionDelay: '100ms' }}>
          Each one floats in, just for you.
        </p>
      </div>

      <div className="mt-12 space-y-8">
        {LOVE_LETTERS.slice(0, visibleCount).map((letter, i) => (
          <div
            key={i}
            className={`relative rounded-2xl border border-rose-200/70 glass-pink p-7 shadow-[0_10px_40px_-12px_rgba(244,63,94,0.25)] ${
              i % 2 === 0 ? 'animate-slide-in-l' : 'animate-slide-in-r'
            }`}
          >
            <div className="absolute -top-3 left-6 rounded-full bg-rose-500 px-3 py-1 text-xs font-semibold text-white shadow">
              {letter.title}
            </div>
            <span className="absolute right-5 top-5 text-2xl opacity-40">💌</span>
            <p className="whitespace-pre-line font-display text-lg leading-relaxed text-rose-900/85">
              {letter.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
