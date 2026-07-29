'use client';

import { useSpeech } from '@/hooks/use-audio';
import { NARRATION_TEXT } from '@/lib/love-content';
import { useReveal } from '@/hooks/use-reveal';
import { Volume2, Square, Play } from 'lucide-react';

export function VoiceNarration() {
  const { speak, stop, speaking, supported } = useSpeech();
  const { ref, visible } = useReveal();

  const lines = NARRATION_TEXT.split('\n\n');

  return (
    <section className="mx-auto max-w-2xl px-5 py-16 sm:py-24">
      <div ref={ref as React.RefObject<HTMLDivElement>} className={`text-center ${visible ? 'is-visible' : ''}`}>
        <span className="mb-4 inline-block text-4xl animate-float">🎧</span>
        <h2 className="font-display text-3xl font-semibold text-rose-600 sm:text-4xl reveal is-visible">
          A Voice Just for You
        </h2>
        <p className="mt-3 text-rose-900/60 reveal is-visible" style={{ transitionDelay: '100ms' }}>
          {supported
            ? 'Press play to hear a little message from the heart.'
            : 'Here is a little message from the heart.'}
        </p>

        {supported && (
          <div className="mt-6 flex items-center justify-center gap-3 reveal is-visible" style={{ transitionDelay: '200ms' }}>
            <button
              onClick={() => (speaking ? stop() : speak(NARRATION_TEXT))}
              className="inline-flex items-center gap-2 rounded-full bg-rose-500 px-6 py-3 font-medium text-white shadow-lg transition-all hover:bg-rose-600 hover:shadow-xl active:scale-95"
            >
              {speaking ? <><Square className="h-4 w-4" /> Stop</> : <><Play className="h-4 w-4" /> Play message</>}
            </button>
            <span className="flex items-center gap-1.5 text-sm text-rose-500">
              <Volume2 className="h-4 w-4" />
              {speaking ? 'Speaking...' : 'Ready'}
            </span>
          </div>
        )}
      </div>

      <div className="mt-10 space-y-3">
        {lines.map((line, i) => (
          <p
            key={i}
            className={`rounded-xl border border-rose-100 bg-white/60 px-5 py-3 text-center font-display text-lg leading-relaxed text-rose-900/85 reveal is-visible`}
            style={{ transitionDelay: `${300 + i * 150}ms` }}
          >
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}
