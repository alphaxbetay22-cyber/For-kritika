'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { MEMORY_CARDS, WORD_ORDER_WORDS, WORD_ORDER_SOLUTION, MAZE } from '@/lib/love-content';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

interface GameProps { onWin: (reveal: string) => void; }

export function LoveGames({ onWin }: { onWin: (reveal: string) => void }) {
  const { ref, visible } = useReveal();
  const [active, setActive] = useState<string | null>(null);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [revealMsg, setRevealMsg] = useState<string | null>(null);

  const games = [
    { id: 'puzzle', title: 'Complete the Heart', emoji: '🧩', subtitle: 'Puzzle 1', reveal: 'You complete my heart.', component: HeartPuzzleGame },
    { id: 'words', title: 'Hidden Love Letter', emoji: '💌', subtitle: 'Puzzle 2', reveal: WORD_ORDER_SOLUTION, component: WordOrderGame },
    { id: 'memory', title: 'Memory Match', emoji: '❤️', subtitle: 'Puzzle 3', reveal: 'Every memory with you is my favorite.', component: MemoryMatchGame },
    { id: 'catch', title: 'Catch the Hearts', emoji: '🌹', subtitle: 'Mini game', reveal: 'You caught my heart forever.', component: CatchHeartsGame },
    { id: 'maze', title: 'Heart Maze', emoji: '💕', subtitle: 'Mini game', reveal: 'No matter how difficult life gets, my heart will always find you.', component: MazeGame },
  ];

  const handleWin = (id: string, reveal: string) => {
    setCompleted((c) => {
      const next = new Set(c).add(id);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('love:game-won', { detail: { id, count: next.size } }));
      }
      return next;
    });
    setRevealMsg(reveal);
    setActive(null);
    onWin(reveal);
  };

  const activeGame = games.find((g) => g.id === active);

  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <div ref={ref as React.RefObject<HTMLDivElement>} className={`text-center ${visible ? 'is-visible' : ''}`}>
        <h2 className="font-display text-3xl font-semibold text-rose-600 sm:text-4xl reveal is-visible">
          Fun Love Games <span className="text-rose-400">just for You</span>
        </h2>
        <p className="mt-3 text-rose-900/60 reveal is-visible" style={{ transitionDelay: '100ms' }}>
          Complete all five little games to unlock the final surprise.
        </p>
        <p className="mt-2 text-sm font-medium text-rose-500 reveal is-visible" style={{ transitionDelay: '150ms' }}>
          {completed.size} / {games.length} completed
        </p>
      </div>

      {/* Game grid */}
      {!active && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((g, i) => {
            const done = completed.has(g.id);
            const ActiveComp = g.component;
            return (
              <button
                key={g.id}
                onClick={() => done ? setRevealMsg(g.reveal) : setActive(g.id)}
                className={cn(
                  'reveal is-visible group relative flex flex-col items-center gap-2 rounded-2xl border p-6 text-center transition-all',
                  done
                    ? 'border-emerald-300 bg-emerald-50/60 hover:border-emerald-400'
                    : 'border-rose-200/70 bg-white/70 hover:border-rose-400 hover:shadow-lg',
                )}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {done && (
                  <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-xs text-white">
                    ✓
                  </span>
                )}
                <span className="text-4xl transition-transform group-hover:scale-110">{g.emoji}</span>
                <span className="text-xs font-medium uppercase tracking-wide text-rose-400">{g.subtitle}</span>
                <span className="font-display text-lg font-semibold text-rose-700">{g.title}</span>
                <span className={cn('text-xs', done ? 'text-emerald-600' : 'text-rose-400/70')}>
                  {done ? 'Completed — tap to replay' : 'Tap to play'}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Active game */}
      {activeGame && (
        <div className="mt-8 animate-fade-up">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-xl font-semibold text-rose-600">
              {activeGame.emoji} {activeGame.title}
            </h3>
            <button
              onClick={() => setActive(null)}
              className="rounded-full border border-rose-200 px-4 py-1.5 text-sm text-rose-500 transition-colors hover:bg-rose-50"
            >
              Back to games
            </button>
          </div>
          <activeGame.component onWin={(r) => handleWin(activeGame.id, r)} />
        </div>
      )}

      {/* Reveal modal */}
      {revealMsg && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-rose-900/30 p-5 backdrop-blur-sm"
          onClick={() => setRevealMsg(null)}
        >
          <div
            className="relative max-w-md animate-bounce-in rounded-3xl border border-rose-200 bg-white p-8 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="mb-4 inline-block text-5xl animate-beat">❤️</span>
            <p className="font-display text-2xl font-semibold leading-snug text-rose-600 text-balance">
              {revealMsg}
            </p>
            <button
              onClick={() => setRevealMsg(null)}
              className="mt-6 rounded-full bg-rose-500 px-6 py-2.5 font-medium text-white transition-colors hover:bg-rose-600"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

/* ============ Game 1: Complete the Heart (drag pieces) ============ */
function HeartPuzzleGame({ onWin }: GameProps) {
  const slots = [
    { id: 0, x: 50, y: 20 },
    { id: 1, x: 28, y: 45 },
    { id: 2, x: 72, y: 45 },
    { id: 3, x: 38, y: 65 },
    { id: 4, x: 62, y: 65 },
  ];
  const [placed, setPlaced] = useState<Set<number>>(new Set());
  const [remaining, setRemaining] = useState(slots.length);
  const containerRef = useRef<HTMLDivElement>(null);

  const onDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('text', 'heart');
  };

  const onDragOver = (e: React.DragEvent) => e.preventDefault();

  const onDrop = (e: React.DragEvent, slotId: number) => {
    e.preventDefault();
    if (placed.has(slotId) || remaining === 0) return;
    setPlaced((p) => {
      const next = new Set(p).add(slotId);
      if (next.size === slots.length) setTimeout(() => onWin('You complete my heart.'), 700);
      return next;
    });
    setRemaining((r) => r - 1);
  };

  return (
    <div ref={containerRef} className="relative mx-auto h-80 max-w-md rounded-2xl border border-rose-200 bg-rose-50/60">
      <div className="absolute left-4 top-4 text-sm text-rose-400">Drag each heart into any outline to fill the heart</div>
      {/* Heart outline background */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">
        <path
          d="M50 25 C50 25 35 10 22 22 C9 34 12 48 50 80 C88 48 91 34 78 22 C65 10 50 25 50 25 Z"
          fill="none"
          stroke="#fda4af"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
      </svg>
      {/* Slots */}
      {slots.map((s) => (
        <div
          key={s.id}
          onDragOver={onDragOver}
          onDrop={(e) => onDrop(e, s.id)}
          className="absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-lg border-2 border-dashed border-rose-300"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
        >
          {placed.has(s.id) && <span className="flex h-full w-full items-center justify-center text-2xl">❤️</span>}
        </div>
      ))}
      {/* Trays */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
        {Array.from({ length: remaining }).map((_, i) => (
          <div
            key={i}
            draggable
            onDragStart={onDragStart}
            className="cursor-grab rounded-lg border border-rose-300 bg-white px-2 py-2 text-2xl shadow active:cursor-grabbing"
          >
            ❤️
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============ Game 2: Hidden Love Letter (word order) ============ */
function WordOrderGame({ onWin }: GameProps) {
  const [shuffled] = useState(() => [...WORD_ORDER_WORDS].sort(() => Math.random() - 0.5));
  const [selected, setSelected] = useState<string[]>([]);
  const [used, setUsed] = useState<Set<number>>(new Set());
  const [error, setError] = useState(false);

  const pick = (word: string, idx: number) => {
    if (used.has(idx)) return;
    setSelected((s) => [...s, word]);
    setUsed((u) => new Set(u).add(idx));
    setError(false);
  };

  const unpick = (i: number) => {
    setSelected((s) => s.filter((_, idx) => idx !== i));
    // rebuild used set from remaining
    setError(false);
  };

  const check = () => {
    const attempt = selected.join(' ');
    if (attempt === WORD_ORDER_SOLUTION) {
      onWin(WORD_ORDER_SOLUTION);
    } else {
      setError(true);
    }
  };

  const reset = () => {
    setSelected([]);
    setUsed(new Set());
    setError(false);
  };

  return (
    <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-6">
      <p className="mb-4 text-sm text-rose-400">Tap the words in the right order to reveal the hidden letter.</p>
      {/* Answer area */}
      <div className={cn('min-h-[3.5rem] rounded-xl border-2 border-dashed p-3', error ? 'border-red-400 bg-red-50' : 'border-rose-300 bg-white')}>
        <div className="flex flex-wrap gap-2">
          {selected.length === 0 && <span className="text-sm text-rose-300">Arrange the words here...</span>}
          {selected.map((w, i) => (
            <button
              key={i}
              onClick={() => unpick(i)}
              className="rounded-lg bg-rose-500 px-3 py-1.5 text-sm font-medium text-white shadow-sm transition-transform hover:scale-105"
            >
              {w}
            </button>
          ))}
        </div>
      </div>
      {error && <p className="mt-2 text-sm text-red-500">Not quite right — try again! ✨</p>}
      {/* Word bank */}
      <div className="mt-5 flex flex-wrap gap-2">
        {shuffled.map((w, i) => (
          <button
            key={i}
            onClick={() => pick(w, i)}
            disabled={used.has(i)}
            className={cn(
              'rounded-lg border px-3 py-1.5 text-sm font-medium transition-all',
              used.has(i)
                ? 'border-rose-100 bg-rose-50 text-rose-200'
                : 'border-rose-300 bg-white text-rose-600 hover:scale-105 hover:shadow',
            )}
          >
            {w}
          </button>
        ))}
      </div>
      <div className="mt-5 flex gap-2">
        <button onClick={check} disabled={selected.length !== WORD_ORDER_WORDS.length} className="rounded-full bg-rose-500 px-5 py-2 text-sm font-medium text-white disabled:opacity-40">
          Reveal letter
        </button>
        <button onClick={reset} className="rounded-full border border-rose-300 px-5 py-2 text-sm text-rose-500">
          Reset
        </button>
      </div>
    </div>
  );
}

/* ============ Game 3: Memory Match ============ */
function MemoryMatchGame({ onWin }: GameProps) {
  const [cards] = useState(() => {
    const subset = MEMORY_CARDS.slice(0, 3);
    const dup = [...subset, ...subset];
    return dup.sort(() => Math.random() - 0.5).map((c, i) => ({ ...c, key: i, flipped: true, matched: false }));
  });
  const [state, setState] = useState(cards);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [locked, setLocked] = useState(true);

  // Peek at all cards for 2.2 seconds, then hide them
  useEffect(() => {
    const t = setTimeout(() => {
      setState((prev) => prev.map((c) => ({ ...c, flipped: false })));
      setLocked(false);
    }, 2200);
    return () => clearTimeout(t);
  }, []);

  const flip = (idx: number) => {
    if (locked || state[idx].flipped || state[idx].matched) return;
    const next = [...state];
    next[idx].flipped = true;
    setState(next);
    const newFlipped = [...flipped, idx];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setLocked(true);
      const [a, b] = newFlipped;
      if (state[a].id === state[b].id) {
        setTimeout(() => {
          const n = [...next];
          n[a].matched = true;
          n[b].matched = true;
          setState(n);
          setFlipped([]);
          setLocked(false);
          if (n.every((c) => c.matched)) setTimeout(() => onWin('Every memory with you is my favorite.'), 600);
        }, 500);
      } else {
        setTimeout(() => {
          const n = [...next];
          n[a].flipped = false;
          n[b].flipped = false;
          setState(n);
          setFlipped([]);
          setLocked(false);
        }, 900);
      }
    }
  };

  return (
    <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5">
      <p className="mb-4 text-center text-sm text-rose-400">Memorize the cards, then flip to find matching pairs!</p>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {state.map((c, i) => (
          <button
            key={c.key}
            onClick={() => flip(i)}
            className={cn(
              'flex aspect-square items-center justify-center rounded-xl border text-3xl transition-all duration-300',
              c.matched
                ? 'border-emerald-300 bg-emerald-50 opacity-60'
                : c.flipped
                ? 'border-rose-400 bg-white scale-105'
                : 'border-rose-200 bg-gradient-to-br from-rose-400 to-pink-500 text-transparent hover:scale-105',
            )}
            style={{ transform: c.flipped || c.matched ? 'rotateY(0deg)' : 'rotateY(0deg)' }}
          >
            {c.flipped || c.matched ? c.emoji : '❤️'}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============ Game 4: Catch the Hearts ============ */
function CatchHeartsGame({ onWin }: GameProps) {
  const [score, setScore] = useState(0);
  const [running, setRunning] = useState(true);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number; speed: number; emoji: string }[]>([]);
  const [basketX, setBasketX] = useState(50);
  const rafRef = useRef<number>(0);
  const areaRef = useRef<HTMLDivElement>(null);
  const TARGET = 100;

  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    let spawnAcc = 0;
    const EMOJIS = ['❤️', '💕', '🌹', '✨'];

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      spawnAcc += dt;
      if (spawnAcc > 700) {
        spawnAcc = 0;
        setHearts((h) => [
          ...h.slice(-12),
          { id: now + Math.random(), x: 10 + Math.random() * 80, y: 0, speed: 0.04 + Math.random() * 0.05, emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)] },
        ]);
      }
      setHearts((h) =>
        h
          .map((heart) => ({ ...heart, y: heart.y + heart.speed * dt }))
          .filter((heart) => {
            // catch detection: basket at bottom ~92%, x within 12% of basketX
            if (heart.y > 88 && heart.y < 96 && Math.abs(heart.x - basketX) < 12) {
              setScore((s) => {
                const ns = s + 10;
                if (ns >= TARGET) {
                  setRunning(false);
                  setTimeout(() => onWin('You caught my heart forever.'), 400);
                }
                return ns;
              });
              return false;
            }
            return heart.y < 100;
          })
      );
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [running, basketX, onWin]);

  const onMove = (e: React.PointerEvent) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setBasketX(Math.max(5, Math.min(95, x)));
  };

  return (
    <div
      ref={areaRef}
      onPointerMove={onMove}
      className="relative h-80 cursor-none overflow-hidden rounded-2xl border border-rose-200 bg-gradient-to-b from-pink-50 to-rose-100"
    >
      <div className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-sm font-semibold text-rose-500">
        Score: {score} / {TARGET}
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <p className="text-sm text-rose-400">Move your cursor to catch the falling hearts</p>
      </div>
      {/* progress bar */}
      <div className="absolute right-4 top-4 h-2 w-24 overflow-hidden rounded-full bg-rose-200">
        <div className="h-full bg-rose-500 transition-all" style={{ width: `${(score / TARGET) * 100}%` }} />
      </div>
      {hearts.map((h) => (
        <span key={h.id} className="absolute text-2xl" style={{ left: `${h.x}%`, top: `${h.y}%` }}>
          {h.emoji}
        </span>
      ))}
      {/* basket */}
      <div className="absolute bottom-2 -translate-x-1/2 text-4xl" style={{ left: `${basketX}%` }}>
        {'🧴'}
      </div>
    </div>
  );
}

/* ============ Game 5: Heart Maze ============ */
function MazeGame({ onWin }: GameProps) {
  const [pos, setPos] = useState({ r: 1, c: 1 });
  const [won, setWon] = useState(false);
  const grid = MAZE;
  const cols = grid[0].length;

  const move = useCallback((dr: number, dc: number) => {
    if (won) return;
    setPos((p) => {
      const nr = p.r + dr;
      const nc = p.c + dc;
      if (nr < 0 || nr >= grid.length || nc < 0 || nc >= cols) return p;
      if (grid[nr][nc] === 1) return p;
      if (grid[nr][nc] === 2) {
        setWon(true);
        setTimeout(() => onWin('No matter how difficult life gets, my heart will always find you.'), 500);
      }
      return { r: nr, c: nc };
    });
  }, [grid, cols, won, onWin]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') { e.preventDefault(); move(-1, 0); }
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1, 0); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); move(0, -1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); move(0, 1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [move]);

  const cellSize = 32;

  return (
    <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5">
      <p className="mb-4 text-center text-sm text-rose-400">Guide the heart through the maze to reach the goal. Use arrow keys or the buttons.</p>
      <div
        className="mx-auto grid"
        style={{
          gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
          gridTemplateRows: `repeat(${grid.length}, ${cellSize}px)`,
        }}
      >
        {grid.map((row, r) =>
          row.map((cell, c) => {
            const isPlayer = r === pos.r && c === pos.c;
            const isGoal = cell === 2;
            const isWall = cell === 1;
            return (
              <div
                key={`${r}-${c}`}
                className={cn(
                  'border border-rose-100',
                  isWall ? 'bg-rose-300' : 'bg-white/60',
                  isGoal && 'bg-emerald-100',
                )}
                style={{ width: cellSize, height: cellSize }}
              >
                {isPlayer && <span className="flex h-full w-full items-center justify-center text-lg animate-beat">{'❤️'}</span>}
                {isGoal && !isPlayer && <span className="flex h-full w-full items-center justify-center text-lg">{'🌹'}</span>}
              </div>
            );
          })
        )}
      </div>
      {/* touch controls */}
      <div className="mx-auto mt-5 grid w-fit grid-cols-3 gap-1.5">
        <div />
        <button onClick={() => move(-1, 0)} className="flex h-12 w-12 items-center justify-center rounded-lg border border-rose-300 bg-white text-xl text-rose-500 active:scale-95">{'↑'}</button>
        <div />
        <button onClick={() => move(0, -1)} className="flex h-12 w-12 items-center justify-center rounded-lg border border-rose-300 bg-white text-xl text-rose-500 active:scale-95">{'←'}</button>
        <button onClick={() => move(1, 0)} className="flex h-12 w-12 items-center justify-center rounded-lg border border-rose-300 bg-white text-xl text-rose-500 active:scale-95">{'↓'}</button>
        <button onClick={() => move(0, 1)} className="flex h-12 w-12 items-center justify-center rounded-lg border border-rose-300 bg-white text-xl text-rose-500 active:scale-95">{'→'}</button>
      </div>
    </div>
  );
}
