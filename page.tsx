'use client';

import { useState, useEffect } from 'react';
import { IntroScreen } from '@/components/love/intro-screen';
import { PetalsOverlay } from '@/components/love/petals-overlay';
import { WelcomeMessage } from '@/components/love/welcome-message';
import { LoveLetters } from '@/components/love/love-letters';
import { StickMan } from '@/components/love/stick-man';
import { VoiceNarration } from '@/components/love/voice-narration';
import { LoveGames } from '@/components/love/love-games';
import { Finale } from '@/components/love/finale';
import { useAudio } from '@/hooks/use-audio';
import { Volume2, VolumeX } from 'lucide-react';

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [showFinale, setShowFinale] = useState(false);
  const { musicPlaying, muted, startMusic, toggleMute } = useAudio();

  const handleEnter = () => {
    setEntered(true);
    startMusic();
  };

  const handleReplay = () => {
    setShowFinale(false);
    setEntered(false);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Audio toggle (visible after intro) */}
      {entered && !showFinale && (
        <button
          onClick={toggleMute}
          aria-label={muted ? 'Unmute music' : 'Mute music'}
          className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-rose-200 bg-white/80 text-rose-500 shadow-lg backdrop-blur transition-all hover:scale-110 active:scale-95"
        >
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5 animate-pulse-soft" />}
        </button>
      )}

      {!entered ? (
        <IntroScreen onEnter={handleEnter} />
      ) : (
        <main>
          <PetalsOverlay active={entered && !showFinale} />
          <WelcomeMessage />
          <LoveLetters />
          <StickMan />
          <VoiceNarration />
          <LoveGames onWin={() => {}} />

          {/* Unlock finale banner */}
          <FinaleUnlock onUnlock={() => setShowFinale(true)} />
        </main>
      )}

      {showFinale && <Finale onReplay={handleReplay} />}
    </div>
  );
}

function FinaleUnlock({ onUnlock }: { onUnlock: () => void }) {
  // The finale unlocks when the user scrolls to this banner; they can also tap to enter.
  const [gamesDone, setGamesDone] = useState(0);

  useEffect(() => {
    // Listen for a custom event dispatched by LoveGames when a game is completed.
    const handler = () => setGamesDone((g) => Math.min(g + 1, 5));
    window.addEventListener('love:game-won', handler);
    return () => window.removeEventListener('love:game-won', handler);
  }, []);

  const allDone = gamesDone >= 5;

  return (
    <section className="mx-auto max-w-2xl px-5 py-20 text-center sm:py-28">
      <div className="rounded-3xl border border-rose-200/70 bg-white/70 p-8 shadow-lg sm:p-12">
        <span className="mb-5 inline-block text-5xl animate-float">{allDone ? '🎆' : '❤️'}</span>
        <h2 className="font-display text-2xl font-semibold text-rose-600 sm:text-3xl">
          {allDone ? 'You completed every game!' : 'A Final Surprise Awaits'}
        </h2>
        <p className="mt-4 text-rose-900/70">
          {allDone
            ? 'Press below to reveal the final message Ayush has for you.'
            : `Complete all five love games above to unlock the final surprise. (${gamesDone}/5 done)`}
        </p>
        <button
          onClick={onUnlock}
          disabled={!allDone}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-rose-500 px-7 py-3.5 font-medium text-white shadow-lg transition-all hover:scale-105 hover:bg-rose-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {allDone ? 'Reveal the final surprise' : 'Locked — finish the games first'}
          <span className="text-lg">{'❤️'}</span>
        </button>

        {!allDone && (
          <p className="mt-4 text-xs text-rose-400">
            Or if you can’t wait, you can still scroll back and play them one by one.
          </p>
        )}
      </div>
    </section>
  );
}
