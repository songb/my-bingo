import { useState, useEffect } from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const SAMPLE_QUESTIONS = [
  'Has traveled abroad',
  'Speaks 2+ languages',
  'Plays an instrument',
  'Loves spicy food',
  'Early bird',
  'Night owl',
  'Coffee lover',
  'Tea enthusiast',
  'Outdoor adventurer'
];

export function StartScreen({ onStart }: StartScreenProps) {
  const [hoveredSquare, setHoveredSquare] = useState<number | null>(null);
  const [markedSquares, setMarkedSquares] = useState<Set<number>>(new Set([4])); // Center square marked
  const [playerCount, setPlayerCount] = useState(0);
  const [gamesCount, setGamesCount] = useState(0);
  const [showWinningPattern, setShowWinningPattern] = useState(false);

  // Animated counters effect
  useEffect(() => {
    const targetPlayers = 12847;
    const targetGames = 4523;
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setPlayerCount(Math.floor(targetPlayers * progress));
      setGamesCount(Math.floor(targetGames * progress));
      
      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    // Trigger winning pattern animation after counters
    const patternTimer = setTimeout(() => {
      setShowWinningPattern(true);
    }, 3000);

    return () => {
      clearInterval(timer);
      clearTimeout(patternTimer);
    };
  }, []);

  const winningLine = [0, 1, 2]; // Top row for demonstration

  const handleSquareHover = (index: number | null) => {
    setHoveredSquare(index);
  };

  const handleSquareClick = (index: number) => {
    setMarkedSquares(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onStart();
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-full p-6 bg-cyber-dark overflow-hidden">
      {/* Animated background grid */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgb(0, 217, 255) 1px, transparent 1px),
            linear-gradient(to bottom, rgb(0, 217, 255) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Scanning line effect */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(0, 217, 255, 0.3) 50%, transparent 100%)',
          height: '200px',
          width: '100%'
        }}
        aria-hidden="true"
      >
        <div className="animate-grid-scan w-full h-full" />
      </div>

      {/* Gradient overlays */}
      <div 
        className="absolute top-0 left-0 w-full h-1/3 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top, rgba(181, 55, 242, 0.15) 0%, transparent 60%)'
        }}
        aria-hidden="true"
      />
      <div 
        className="absolute bottom-0 right-0 w-full h-1/3 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at bottom right, rgba(0, 217, 255, 0.15) 0%, transparent 60%)'
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 text-center max-w-4xl w-full">
        {/* Title with neon glow */}
        <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.1s', opacity: 0 }}>
          <h1 
            className="text-6xl md:text-8xl font-bold mb-2 animate-neon-glow"
            style={{ 
              fontFamily: 'var(--font-cyber)',
              color: 'rgb(0, 217, 255)',
              textShadow: '0 0 20px rgba(0, 217, 255, 0.8), 0 0 40px rgba(0, 217, 255, 0.4)'
            }}
          >
            SOC OPS
          </h1>
          <p 
            className="text-2xl md:text-3xl font-bold tracking-wider"
            style={{ 
              fontFamily: 'var(--font-cyber)',
              color: 'rgb(255, 0, 110)',
              textShadow: '0 0 10px rgba(255, 0, 110, 0.6)'
            }}
          >
            SOCIAL // BINGO
          </p>
        </div>

        {/* Stats bar */}
        <div 
          className="flex justify-center gap-8 mb-12 animate-slide-up" 
          style={{ animationDelay: '0.3s', opacity: 0 }}
        >
          <div className="text-center">
            <div 
              className="text-3xl md:text-4xl font-bold mb-1 animate-counter"
              style={{ 
                fontFamily: 'var(--font-cyber)',
                color: 'rgb(0, 255, 159)',
                textShadow: '0 0 10px rgba(0, 255, 159, 0.6)'
              }}
            >
              {playerCount.toLocaleString()}
            </div>
            <div className="text-xs md:text-sm text-neon-blue/70 uppercase tracking-wider">
              Players Active
            </div>
          </div>
          <div 
            className="w-px bg-neon-blue/30"
            style={{ height: '50px' }}
          />
          <div className="text-center">
            <div 
              className="text-3xl md:text-4xl font-bold mb-1 animate-counter"
              style={{ 
                fontFamily: 'var(--font-cyber)',
                color: 'rgb(255, 234, 0)',
                textShadow: '0 0 10px rgba(255, 234, 0, 0.6)'
              }}
            >
              {gamesCount.toLocaleString()}
            </div>
            <div className="text-xs md:text-sm text-neon-blue/70 uppercase tracking-wider">
              Games Won Today
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-center justify-center mb-12">
          {/* Interactive bingo preview */}
          <div 
            className="animate-slide-up" 
            style={{ animationDelay: '0.5s', opacity: 0 }}
          >
            <h2 
              className="text-xl md:text-2xl font-bold mb-4 text-neon-pink uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-cyber)' }}
            >
              &gt; Interactive Preview
            </h2>
            <div 
              className="relative p-6 rounded-lg border-2"
              style={{
                borderColor: 'rgb(0, 217, 255)',
                background: 'rgba(10, 10, 15, 0.8)',
                boxShadow: '0 0 30px rgba(0, 217, 255, 0.3)'
              }}
            >
              <div className="grid grid-cols-3 gap-2" role="grid" aria-label="Interactive bingo preview">
                {SAMPLE_QUESTIONS.slice(0, 9).map((question, index) => {
                  const isMarked = markedSquares.has(index);
                  const isWinning = showWinningPattern && winningLine.includes(index);
                  const isHovered = hoveredSquare === index;
                  
                  return (
                    <button
                      key={index}
                      onClick={() => handleSquareClick(index)}
                      onMouseEnter={() => handleSquareHover(index)}
                      onMouseLeave={() => handleSquareHover(null)}
                      onFocus={() => handleSquareHover(index)}
                      onBlur={() => handleSquareHover(null)}
                      className="relative w-20 h-20 md:w-24 md:h-24 text-xs p-2 rounded border transition-all duration-300 cursor-pointer"
                      style={{
                        borderColor: isWinning ? 'rgb(0, 255, 159)' : isMarked ? 'rgb(255, 0, 110)' : 'rgb(0, 217, 255)',
                        backgroundColor: isMarked ? 'rgba(255, 0, 110, 0.2)' : 'rgba(0, 217, 255, 0.05)',
                        color: isMarked ? 'rgb(255, 0, 110)' : 'rgb(0, 217, 255)',
                        borderWidth: isWinning ? '3px' : '2px',
                        boxShadow: isWinning 
                          ? '0 0 20px rgba(0, 255, 159, 0.6), inset 0 0 20px rgba(0, 255, 159, 0.2)' 
                          : isMarked
                          ? '0 0 15px rgba(255, 0, 110, 0.4)'
                          : isHovered 
                          ? '0 0 20px rgba(0, 217, 255, 0.6)' 
                          : 'none',
                        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                        fontFamily: 'var(--font-cyber)'
                      }}
                      aria-pressed={isMarked}
                      aria-label={`${question}${isMarked ? ' - marked' : ''}`}
                    >
                      {index === 4 ? (
                        <span className="text-2xl">★</span>
                      ) : (
                        <span className="leading-tight">{question}</span>
                      )}
                      {isMarked && index !== 4 && (
                        <div 
                          className="absolute inset-0 flex items-center justify-center text-4xl"
                          style={{ color: 'rgb(255, 0, 110)' }}
                        >
                          ✓
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 text-sm text-neon-blue/60 italic text-center">
                Click squares to mark them!
              </p>
            </div>
          </div>

          {/* How to play */}
          <div 
            className="animate-slide-up" 
            style={{ animationDelay: '0.7s', opacity: 0 }}
          >
            <div 
              className="p-6 rounded-lg border-2 max-w-md"
              style={{
                borderColor: 'rgb(255, 0, 110)',
                background: 'rgba(10, 10, 15, 0.8)',
                boxShadow: '0 0 30px rgba(255, 0, 110, 0.3)'
              }}
            >
              <h2 
                className="text-xl md:text-2xl font-bold mb-4 text-neon-pink uppercase tracking-wider"
                style={{ fontFamily: 'var(--font-cyber)' }}
              >
                &gt; Mission Brief
              </h2>
              <ul className="text-left space-y-3" style={{ color: 'rgb(0, 217, 255)' }}>
                <li className="flex items-start gap-3">
                  <span 
                    className="text-neon-green font-bold flex-shrink-0"
                    style={{ textShadow: '0 0 5px rgba(0, 255, 159, 0.6)' }}
                  >
                    [1]
                  </span>
                  <span className="text-sm md:text-base">Find people who match the questions in each square</span>
                </li>
                <li className="flex items-start gap-3">
                  <span 
                    className="text-neon-green font-bold flex-shrink-0"
                    style={{ textShadow: '0 0 5px rgba(0, 255, 159, 0.6)' }}
                  >
                    [2]
                  </span>
                  <span className="text-sm md:text-base">Tap a square when you find a match</span>
                </li>
                <li className="flex items-start gap-3">
                  <span 
                    className="text-neon-green font-bold flex-shrink-0"
                    style={{ textShadow: '0 0 5px rgba(0, 255, 159, 0.6)' }}
                  >
                    [3]
                  </span>
                  <span className="text-sm md:text-base">Get 5 in a row (horizontal, vertical, or diagonal) to win!</span>
                </li>
              </ul>
              
              {/* Achievement preview */}
              <div 
                className="mt-6 p-3 rounded border"
                style={{
                  borderColor: 'rgb(181, 55, 242)',
                  background: 'rgba(181, 55, 242, 0.1)',
                  boxShadow: '0 0 15px rgba(181, 55, 242, 0.2)'
                }}
              >
                <div className="flex items-center gap-2 text-xs md:text-sm">
                  <span className="text-2xl">🏆</span>
                  <div>
                    <div 
                      className="font-bold text-neon-purple"
                      style={{ fontFamily: 'var(--font-cyber)' }}
                    >
                      ACHIEVEMENT UNLOCKED
                    </div>
                    <div className="text-neon-blue/60">Complete your first game!</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div 
          className="animate-slide-up" 
          style={{ animationDelay: '0.9s', opacity: 0 }}
        >
          <button
            onClick={onStart}
            onKeyDown={handleKeyDown}
            className="group relative px-12 py-6 text-2xl md:text-3xl font-bold rounded-lg transition-all duration-300 animate-pulse-neon"
            style={{
              fontFamily: 'var(--font-cyber)',
              color: 'rgb(10, 10, 15)',
              background: 'linear-gradient(135deg, rgb(0, 255, 159) 0%, rgb(0, 217, 255) 100%)',
              boxShadow: '0 0 20px rgba(0, 255, 159, 0.6), 0 0 40px rgba(0, 217, 255, 0.4)',
              border: 'none'
            }}
            aria-label="Start the game"
          >
            <span className="relative z-10 uppercase tracking-wider">
              &gt;&gt; INITIATE GAME
            </span>
            
            {/* Shimmer effect */}
            <div 
              className="absolute inset-0 rounded-lg animate-shimmer opacity-30"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent)',
                pointerEvents: 'none'
              }}
              aria-hidden="true"
            />
          </button>
          
          <p 
            className="mt-4 text-sm text-neon-blue/60 uppercase tracking-wider"
            style={{ fontFamily: 'var(--font-cyber)' }}
          >
            Press Enter or Click to Begin
          </p>
        </div>
      </div>
    </div>
  );
}
