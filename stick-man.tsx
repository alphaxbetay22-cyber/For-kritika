'use client';

import { useEffect, useRef, useState } from 'react';
import { useReveal } from '@/hooks/use-reveal';

type Phase = 'idle' | 'walking' | 'picking' | 'giving' | 'done';

export function StickMan() {
  const { ref, visible } = useReveal();
  const [phase, setPhase] = useState<Phase>('idle');
  const [hearts, setHearts] = useState<number[]>([]);
  const [pos, setPos] = useState(0);
  const [hasFlower, setHasFlower] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!visible || startedRef.current) return;
    startedRef.current = true;

    let step = 0;
    const cycle = () => {
      // Ayush walks to the flower patch (left -> center-left)
      setPhase('walking');
      setHasFlower(false);
      animatePos(8, 38, 2000, () => {
        // Picks flowers
        setPhase('picking');
        setTimeout(() => {
          setHasFlower(true);
          // Walks to Kritika (center-left -> right)
          setPhase('walking');
          animatePos(38, 70, 2200, () => {
            // Gives flowers
            setPhase('giving');
            const newHearts = Array.from({ length: 8 }, (_, i) => Date.now() + i);
            setHearts(newHearts);
            setTimeout(() => {
              setPhase('done');
              setHearts([]);
              // pause then restart
              setTimeout(() => {
                setPhase('walking');
                animatePos(70, 8, 2400, () => {
                  setPhase('idle');
                });
              }, 2500);
            }, 2200);
          });
        }, 1200);
      });
    };

    const animatePos = (from: number, to: number, duration: number, cb: () => void) => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setPos(from + (to - from) * eased);
        if (p < 1) requestAnimationFrame(tick);
        else cb();
      };
      requestAnimationFrame(tick);
    };

    cycle();
    step++;
    const interval = setInterval(() => {
      cycle();
      step++;
    }, 10000);

    return () => clearInterval(interval);
  }, [visible]);

  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <div ref={ref as React.RefObject<HTMLDivElement>} className={`text-center ${visible ? 'is-visible' : ''}`}>
        <h2 className="font-display text-3xl font-semibold text-rose-600 sm:text-4xl reveal is-visible">
          A Little Visitor <span className="text-rose-400">for You</span>
        </h2>
      </div>

      <div className="relative mt-10 h-72 overflow-hidden rounded-2xl border border-rose-200/70 bg-gradient-to-b from-rose-50 to-pink-100 sm:h-80">
        {/* ground */}
        <div className="absolute bottom-0 h-16 w-full bg-gradient-to-t from-emerald-100/80 to-transparent" />
        {/* flower patch */}
        <div className="absolute bottom-12 left-[8%] text-3xl">🌹🌸🌹</div>

        {/* Kritika (right) */}
        <div className="absolute bottom-12 right-[18%] flex flex-col items-center">
          <StickFigure color="#e11d48" variant="kritika" />
          <span className="mt-1 rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-semibold text-white">Kritika</span>
        </div>

        {/* Ayush (moving) */}
        <div
          className="absolute bottom-12 flex flex-col items-center transition-none"
          style={{ left: `${pos}%` }}
        >
          <div className="relative">
            <StickFigure color="#0f172a" variant="ayush" walking={phase === 'walking'} hasFlower={hasFlower && phase !== 'picking'} />
            {hasFlower && phase !== 'picking' && (
              <span className="absolute -right-4 top-2 text-2xl animate-bounce-in">🌹</span>
            )}
            {/* rising hearts when giving */}
            {hearts.map((h, i) => (
              <span
                key={h}
                className="absolute left-1/2 top-0 animate-rise text-xl"
                style={{ animationDelay: `${i * 120}ms`, left: `${20 + i * 12}%` }}
              >
                {'❤️'}
              </span>
            ))}
          </div>
          <span className="mt-1 rounded-full bg-slate-700 px-2 py-0.5 text-[10px] font-semibold text-white">Ayush</span>
        </div>

        {/* speech bubble */}
        {phase === 'giving' && (
          <div className="absolute bottom-40 left-1/2 -translate-x-1/2 animate-bounce-in rounded-2xl bg-white px-4 py-2 text-sm font-medium text-rose-600 shadow-lg">
            These flowers are for you, Kritika.
            <span className="absolute -bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-white" />
          </div>
        )}

        {/* status label */}
        <div className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-rose-500">
          {phaseLabel(phase)}
        </div>
      </div>
    </section>
  );
}

function phaseLabel(p: Phase) {
  switch (p) {
    case 'walking': return 'Walking...';
    case 'picking': return 'Picking flowers 🌹';
    case 'giving': return 'Giving flowers 💐';
    case 'done': return 'Hearts sent ❤️';
    default: return 'Waiting...';
  }
}

function StickFigure({
  color, variant, walking, hasFlower,
}: { color: string; variant: 'ayush' | 'kritika'; walking?: boolean; hasFlower?: boolean }) {
  const bob = walking ? 'animate-walk' : '';
  return (
    <svg viewBox="0 0 40 80" className={`h-20 w-12 ${bob}`} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round">
      {/* head */}
      <circle cx="20" cy="10" r="7" fill={variant === 'kritika' ? '#fda4af' : '#94a3b8'} stroke={color} />
      {variant === 'kritika' && <path d="M13 8 Q20 2 27 8" stroke="#e11d48" strokeWidth="2" />}
      {/* body */}
      <line x1="20" y1="17" x2="20" y2="45" />
      {/* arms */}
      {hasFlower ? (
        <line x1="20" y1="24" x2="32" y2="20" />
      ) : (
        <line x1="20" y1="24" x2="10" y2="34" />
      )}
      <line x1="20" y1="24" x2="30" y2="34" />
      {/* legs */}
      <line x1="20" y1="45" x2="13" y2="62" />
      <line x1="20" y1="45" x2="27" y2="62" />
    </svg>
  );
}
