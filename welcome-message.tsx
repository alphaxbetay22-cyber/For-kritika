'use client';

import { useReveal } from '@/hooks/use-reveal';

export function WelcomeMessage() {
  const { ref, visible } = useReveal();

  return (
    <section className="mx-auto max-w-2xl px-5 py-20 text-center sm:py-28">
      <div ref={ref as React.RefObject<HTMLDivElement>} className={visible ? 'is-visible' : ''}>
        <span className="mb-6 inline-block animate-bounce-in text-5xl">🌹</span>
        <h2 className="font-display text-3xl font-semibold leading-tight text-rose-600 text-balance sm:text-5xl reveal is-visible">
          My Dearest Kritika <span className="text-rose-400">❤️</span>
        </h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-rose-900/80 text-pretty">
          <p className="reveal is-visible" style={{ transitionDelay: '120ms' }}>
            Out of all the beautiful people in this world, you are the one who makes my heart smile.
          </p>
          <p className="reveal is-visible" style={{ transitionDelay: '240ms' }}>
            Every conversation with you turns an ordinary day into a beautiful memory.
          </p>
          <p className="reveal is-visible" style={{ transitionDelay: '360ms' }}>
            Thank you for existing.
          </p>
          <p className="reveal is-visible" style={{ transitionDelay: '480ms' }}>
            Thank you for making my life brighter.
          </p>
        </div>
      </div>
    </section>
  );
}
