import { useState } from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const DEMO_SQUARES = [
  { id: 0, text: 'Find someone who bikes to work', marked: false },
  { id: 1, text: 'Find someone who has lived abroad', marked: true },
  { id: 2, text: 'Find someone with a pet', marked: false },
  { id: 3, text: 'Find someone who speaks 3+ languages', marked: true },
  { id: 4, text: 'Find someone who plays an instrument', marked: false },
];

// Step progression constants
const STEP_2_TRIGGER_SQUARE = 2; // Clicking "Find someone with a pet" advances to step 2
const STEP_3_TRIGGER_SQUARE = 4; // Clicking "Find someone who plays an instrument" advances to step 3

export function StartScreen({ onStart }: StartScreenProps) {
  const [hoveredSquare, setHoveredSquare] = useState<number | null>(null);
  const [step, setStep] = useState<number>(1);

  const handleDemoClick = (id: number) => {
    if (id === STEP_2_TRIGGER_SQUARE) {
      setStep(2);
    } else if (id === STEP_3_TRIGGER_SQUARE) {
      setStep(3);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  };

  return (
    <div className="flex items-center justify-center min-h-full bg-neutral-50">
      <div className="w-full max-w-2xl px-8 py-16">
        {/* Header with strong hierarchy */}
        <div className="mb-16">
          <div className="mb-2 text-sm font-medium tracking-[0.2em] text-neutral-800 uppercase">
            Social Mixer Game
          </div>
          <h1 className="text-7xl font-bold tracking-tight text-primary leading-[0.95] mb-4">
            Soc Ops
          </h1>
          <p className="text-xl text-neutral-800 font-light tracking-wide">
            Connect through conversation
          </p>
        </div>

        {/* Interactive preview section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-medium tracking-[0.15em] text-neutral-800 uppercase">
              How It Works
            </h2>
            <div className="flex gap-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1 w-8 transition-colors duration-300 ${
                    s <= step ? 'bg-primary' : 'bg-neutral-200'
                  }`}
                  aria-label={`Step ${s}${s <= step ? ' completed' : ''}`}
                />
              ))}
            </div>
          </div>

          {/* Demo bingo grid */}
          <div className="border-2 border-primary bg-white p-8 mb-6">
            <div className="grid grid-cols-5 gap-2">
              {DEMO_SQUARES.map((square) => (
                <button
                  key={square.id}
                  onClick={() => handleDemoClick(square.id)}
                  onMouseEnter={() => setHoveredSquare(square.id)}
                  onMouseLeave={() => setHoveredSquare(null)}
                  onKeyDown={(e) => handleKeyDown(e, () => handleDemoClick(square.id))}
                  className={`
                    aspect-square border-2 p-2 text-xs font-medium leading-tight
                    transition-all duration-200 ease-out
                    focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                    ${
                      square.marked
                        ? 'border-primary bg-primary text-neutral-50'
                        : 'border-neutral-200 bg-white text-neutral-800 hover:border-neutral-800'
                    }
                    ${hoveredSquare === square.id && !square.marked ? 'scale-105' : 'scale-100'}
                  `}
                  aria-label={square.text}
                  aria-pressed={square.marked}
                >
                  <span className="block text-[0.55rem] leading-tight">
                    {square.text}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Step indicator with instructions */}
          <div className="space-y-4">
            <div className={`transition-opacity duration-300 ${step >= 1 ? 'opacity-100' : 'opacity-0'}`}>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 border-2 border-primary flex items-center justify-center text-sm font-bold text-primary">
                  1
                </div>
                <div className="pt-1">
                  <p className="text-sm font-medium text-neutral-900 mb-1">
                    Find people who match
                  </p>
                  <p className="text-xs text-neutral-800 font-light leading-relaxed">
                    Each square has a prompt. Find someone at the event who matches it.
                  </p>
                </div>
              </div>
            </div>

            <div className={`transition-opacity duration-300 ${step >= 2 ? 'opacity-100' : 'opacity-30'}`}>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 border-2 border-primary flex items-center justify-center text-sm font-bold text-primary">
                  2
                </div>
                <div className="pt-1">
                  <p className="text-sm font-medium text-neutral-900 mb-1">
                    Mark your matches
                  </p>
                  <p className="text-xs text-neutral-800 font-light leading-relaxed">
                    Tap a square when you find someone. Try it above!
                  </p>
                </div>
              </div>
            </div>

            <div className={`transition-opacity duration-300 ${step >= 3 ? 'opacity-100' : 'opacity-30'}`}>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 border-2 border-primary flex items-center justify-center text-sm font-bold text-primary">
                  3
                </div>
                <div className="pt-1">
                  <p className="text-sm font-medium text-neutral-900 mb-1">
                    Get five in a row
                  </p>
                  <p className="text-xs text-neutral-800 font-light leading-relaxed">
                    Complete a row, column, or diagonal to win. Center square is free!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA with clear hierarchy */}
        <div className="border-2 border-primary">
          <button
            onClick={onStart}
            onKeyDown={(e) => handleKeyDown(e, onStart)}
            className="
              w-full bg-primary text-neutral-50 py-6 px-8
              text-base font-bold tracking-[0.1em] uppercase
              transition-all duration-200 ease-out
              hover:bg-neutral-900 
              active:scale-[0.98]
              focus:outline-none focus:ring-4 focus:ring-primary focus:ring-offset-4
            "
          >
            Start Game
          </button>
        </div>

        {/* Footer note */}
        <div className="mt-8 text-center">
          <p className="text-xs text-neutral-800 font-light tracking-wide">
            Best experienced in person · Mobile friendly
          </p>
        </div>
      </div>
    </div>
  );
}
