import { useState } from 'react';

interface StartScreenProps {
  onStart: () => void;
}

type TutorialStep = 0 | 1 | 2 | 3;

const TUTORIAL_COMPLETED_KEY = 'bingo-tutorial-completed';

function checkTutorialCompleted(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const completed = localStorage.getItem(TUTORIAL_COMPLETED_KEY);
  return completed === 'true';
}

export function StartScreen({ onStart }: StartScreenProps) {
  const [tutorialStep, setTutorialStep] = useState<TutorialStep>(0);
  const [demoSquareMarked, setDemoSquareMarked] = useState(false);
  const [demoMatchFound, setDemoMatchFound] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [tutorialCompleted] = useState(() => checkTutorialCompleted());

  const handleSkipTutorial = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(TUTORIAL_COMPLETED_KEY, 'true');
    }
    onStart();
  };

  const handleStartTutorial = () => {
    setTutorialStep(1);
  };

  const handleDemoSquareClick = () => {
    if (tutorialStep === 1 && !demoSquareMarked) {
      setDemoSquareMarked(true);
      setShowConfetti(true);
      setTimeout(() => {
        setShowConfetti(false);
        setTimeout(() => setTutorialStep(2), 500);
      }, 1500);
    }
  };

  const handleFindMatch = () => {
    if (tutorialStep === 2 && !demoMatchFound) {
      setDemoMatchFound(true);
      setShowConfetti(true);
      setTimeout(() => {
        setShowConfetti(false);
        setTimeout(() => setTutorialStep(3), 500);
      }, 1500);
    }
  };

  const handleFinishTutorial = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(TUTORIAL_COMPLETED_KEY, 'true');
    }
    onStart();
  };

  // Welcome screen (step 0)
  if (tutorialStep === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full p-6 bg-gradient-to-br from-tutorial-bg via-orange-50 to-yellow-50 font-playful">
        <div className="text-center max-w-md">
          {/* Animated logo/title */}
          <div className="mb-6 animate-[bounce_2s_ease-in-out_infinite]">
            <div className="inline-block bg-gradient-to-r from-tutorial-primary to-tutorial-orange text-white rounded-3xl px-8 py-3 transform rotate-[-2deg] shadow-lg">
              <h1 className="text-5xl font-extrabold tracking-tight">Soc Ops</h1>
            </div>
          </div>
          
          <p className="text-2xl font-semibold text-gray-800 mb-2">Social Bingo</p>
          <p className="text-gray-600 mb-8">Find friends, make connections, have fun! 🎉</p>
          
          {/* Feature highlights */}
          <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-xl border-2 border-tutorial-secondary mb-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-tutorial-accent rounded-full w-8 h-8 flex items-center justify-center text-white font-bold flex-shrink-0">1</div>
                <p className="text-left text-gray-700 font-medium">Meet people who match fun questions</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-tutorial-primary rounded-full w-8 h-8 flex items-center justify-center text-white font-bold flex-shrink-0">2</div>
                <p className="text-left text-gray-700 font-medium">Mark squares as you find matches</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-tutorial-orange rounded-full w-8 h-8 flex items-center justify-center text-white font-bold flex-shrink-0">3</div>
                <p className="text-left text-gray-700 font-medium">Get 5 in a row to win!</p>
              </div>
            </div>
          </div>

          {/* Social proof */}
          <div className="mb-8 text-sm text-gray-600 flex items-center justify-center gap-2">
            <span className="text-2xl">🎮</span>
            <span className="font-medium">Learn in 30 seconds!</span>
          </div>

          {/* Action buttons */}
          <div className="space-y-3">
            <button
              onClick={handleStartTutorial}
              className="w-full bg-gradient-to-r from-tutorial-primary to-tutorial-orange text-white font-bold py-4 px-8 rounded-xl text-lg shadow-lg transform transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Let's Play! 🚀
            </button>
            
            {tutorialCompleted && (
              <button
                onClick={handleSkipTutorial}
                className="w-full text-gray-600 font-medium py-3 px-6 rounded-xl transition-colors hover:text-gray-800 hover:bg-white/50"
              >
                Skip Tutorial
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Step 1: Click a square
  if (tutorialStep === 1) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full p-6 bg-gradient-to-br from-tutorial-bg via-orange-50 to-yellow-50 font-playful">
        <div className="text-center max-w-md">
          {/* Progress indicator */}
          <div className="mb-6 flex justify-center gap-2">
            <div className="w-12 h-2 bg-tutorial-primary rounded-full"></div>
            <div className="w-12 h-2 bg-gray-300 rounded-full"></div>
            <div className="w-12 h-2 bg-gray-300 rounded-full"></div>
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mb-3">Step 1: Mark a Square 🎯</h2>
          <p className="text-gray-600 mb-8">Tap the square below to mark it!</p>

          {/* Demo square */}
          <div className="flex justify-center mb-6">
            <button
              onClick={handleDemoSquareClick}
              disabled={demoSquareMarked}
              className={`w-40 h-40 rounded-2xl border-4 font-bold text-gray-800 transition-all duration-300 transform ${
                demoSquareMarked
                  ? 'bg-tutorial-accent border-tutorial-accent text-white scale-110 shadow-2xl'
                  : 'bg-white border-gray-300 hover:border-tutorial-primary hover:scale-105 shadow-lg'
              }`}
              aria-label="Demo square"
            >
              <span className="text-sm">Loves coffee ☕</span>
            </button>
          </div>

          {demoSquareMarked && (
            <div className="text-tutorial-accent text-xl font-bold animate-[bounce_0.5s_ease-in-out]">
              ✓ Perfect! You got it! 🎉
            </div>
          )}

          {/* Confetti animation */}
          {showConfetti && (
            <div className="fixed inset-0 pointer-events-none flex items-center justify-center">
              <div className="text-6xl animate-[ping_1s_ease-in-out]">🎊</div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Step 2: Find a match
  if (tutorialStep === 2) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full p-6 bg-gradient-to-br from-tutorial-bg via-orange-50 to-yellow-50 font-playful">
        <div className="text-center max-w-md">
          {/* Progress indicator */}
          <div className="mb-6 flex justify-center gap-2">
            <div className="w-12 h-2 bg-tutorial-primary rounded-full"></div>
            <div className="w-12 h-2 bg-tutorial-primary rounded-full"></div>
            <div className="w-12 h-2 bg-gray-300 rounded-full"></div>
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mb-3">Step 2: Find a Match 🔍</h2>
          <p className="text-gray-600 mb-8">Talk to people and find someone who matches!</p>

          {/* Demo interaction */}
          <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-xl border-2 border-tutorial-secondary mb-6">
            <div className="text-left space-y-4">
              <div className="bg-tutorial-bg rounded-xl p-4 border-2 border-dashed border-tutorial-primary">
                <p className="font-semibold text-gray-800 mb-2">Question:</p>
                <p className="text-gray-700">"Has traveled to more than 5 countries"</p>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="text-4xl">👤</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">You ask someone...</p>
                  <p className="font-medium text-gray-800">"Hey! Have you traveled a lot?"</p>
                </div>
              </div>

              <button
                onClick={handleFindMatch}
                disabled={demoMatchFound}
                className={`w-full font-bold py-3 px-6 rounded-xl transition-all duration-200 transform ${
                  demoMatchFound
                    ? 'bg-tutorial-accent text-white scale-105 shadow-lg'
                    : 'bg-tutorial-primary text-white hover:scale-105 shadow-lg'
                }`}
              >
                {demoMatchFound ? '✓ Match Found! 🎉' : 'They match! ✓'}
              </button>
            </div>
          </div>

          {/* Confetti animation */}
          {showConfetti && (
            <div className="fixed inset-0 pointer-events-none flex items-center justify-center">
              <div className="text-6xl animate-[ping_1s_ease-in-out]">🎊</div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Step 3: Win pattern
  if (tutorialStep === 3) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full p-6 bg-gradient-to-br from-tutorial-bg via-orange-50 to-yellow-50 font-playful">
        <div className="text-center max-w-md">
          {/* Progress indicator */}
          <div className="mb-6 flex justify-center gap-2">
            <div className="w-12 h-2 bg-tutorial-primary rounded-full"></div>
            <div className="w-12 h-2 bg-tutorial-primary rounded-full"></div>
            <div className="w-12 h-2 bg-tutorial-primary rounded-full"></div>
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mb-3">Step 3: Get 5 in a Row! 🏆</h2>
          <p className="text-gray-600 mb-8">Complete a line to win - horizontal, vertical, or diagonal!</p>

          {/* Mini board demonstration */}
          <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-xl border-2 border-tutorial-secondary mb-6">
            <div className="grid grid-cols-5 gap-1 mb-4">
              {Array.from({ length: 25 }, (_, i) => {
                const isWinningSquare = i === 0 || i === 1 || i === 2 || i === 3 || i === 4;
                return (
                  <div
                    key={i}
                    className={`aspect-square rounded-lg border-2 flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                      isWinningSquare
                        ? 'bg-tutorial-accent border-tutorial-accent text-white animate-[pulse_1s_ease-in-out_infinite]'
                        : i === 12
                        ? 'bg-tutorial-secondary border-tutorial-secondary text-gray-700'
                        : 'bg-gray-100 border-gray-300 text-gray-400'
                    }`}
                  >
                    {isWinningSquare ? '✓' : i === 12 ? '★' : ''}
                  </div>
                );
              })}
            </div>
            <p className="text-sm text-gray-600 font-medium">Top row complete = BINGO! 🎉</p>
          </div>

          {/* Achievement unlocked */}
          <div className="bg-gradient-to-r from-tutorial-primary to-tutorial-orange text-white rounded-2xl p-6 shadow-xl mb-6 transform animate-[bounce_2s_ease-in-out_infinite]">
            <div className="text-4xl mb-2">🏆</div>
            <p className="font-bold text-xl mb-1">Achievement Unlocked!</p>
            <p className="text-sm opacity-90">You're ready to play!</p>
          </div>

          <button
            onClick={handleFinishTutorial}
            className="w-full bg-gradient-to-r from-tutorial-primary to-tutorial-orange text-white font-bold py-4 px-8 rounded-xl text-lg shadow-lg transform transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Start Playing! 🎮
          </button>
        </div>
      </div>
    );
  }

  return null;
}
