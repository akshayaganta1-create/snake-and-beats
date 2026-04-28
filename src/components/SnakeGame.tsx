import { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(0);
  
  const directionRef = useRef(direction);
  directionRef.current = direction;

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    generateFood(INITIAL_SNAKE);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' || e.key === 'Escape') {
        setIsPaused(p => !p);
        return;
      }

      if (isGameOver || isPaused) return;

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver, isPaused]);

  // Main game loop
  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y
        };

        // Collision with walls
        if (
          newHead.x < 0 || 
          newHead.x >= GRID_SIZE || 
          newHead.y < 0 || 
          newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          return prevSnake;
        }

        // Collision with self
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Eat food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          generateFood(newSnake);
        } else {
          newSnake.pop(); // Remove tail if no food eaten
        }

        return newSnake;
      });
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, speed);

    return () => clearInterval(intervalId);
  }, [direction, food, isGameOver, isPaused, score, highScore, generateFood]);

  return (
    <div className="flex flex-col xl:flex-row items-center xl:items-start gap-8 w-full max-w-[800px] mx-auto min-h-[500px]">
      
      {/* Game Window Container */}
      <div className="flex-1 flex flex-col items-center">
        {/* Mobile/Tablet Score Header */}
        <div className="flex xl:hidden items-center justify-between w-full mb-6 max-w-[500px] px-2">
          <div className="text-left">
            <p className="text-[10px] uppercase tracking-widest text-[#666] mb-1">Score</p>
            <p className="text-4xl md:text-5xl font-black italic text-white leading-none">{score}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-widest text-[#666] mb-1">Best</p>
            <p className="text-2xl md:text-3xl font-bold font-mono text-[#00ffff]">{String(highScore).padStart(4, '0')}</p>
          </div>
        </div>

        <div 
          className="relative bg-[#000] border-2 border-[#333] shadow-[0_0_40px_rgba(0,0,0,0.5)] overflow-hidden"
          style={{ 
            width: 'clamp(280px, 100%, 500px)', 
            aspectRatio: '1/1',
          }}
        >
          {/* Grid Background */}
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(#333 1px, transparent 1px)`,
              backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
            }}
          />

          {/* Food */}
          <div 
            className="absolute bg-[#ff00ff] rounded-full shadow-[0_0_20px_#ff00ff] animate-pulse"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(food.x * 100) / GRID_SIZE}%`,
              top: `${(food.y * 100) / GRID_SIZE}%`,
            }}
          />

          {/* Snake */}
          {snake.map((segment, i) => (
            <div 
              key={`${segment.x}-${segment.y}-${i}`}
              className={`absolute ${
                i === 0 
                  ? 'bg-[#00ffff] shadow-[0_0_15px_#00ffff] z-10' 
                  : 'bg-[#00ffff]/60'
              }`}
              style={{
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                left: `${(segment.x * 100) / GRID_SIZE}%`,
                top: `${(segment.y * 100) / GRID_SIZE}%`,
                transform: i === 0 ? 'scale(1.1)' : 'scale(0.95)',
                transition: 'left 0.1s linear, top 0.1s linear' // Smooth movement visually
              }}
            />
          ))}

          {/* Game Over Overlay */}
          {isGameOver && (
            <div className="absolute inset-0 bg-[#000]/80 flex flex-col items-center justify-center z-20">
              <p className="text-[10px] tracking-[0.4em] text-[#444] uppercase mb-2">System Status</p>
              <h2 className="text-[#ff0000] text-3xl font-black italic mb-6 animate-pulse">SYSTEM_FAILURE</h2>
              <button 
                onClick={resetGame}
                className="px-6 py-2 border-2 border-[#00ffff] text-[#00ffff] text-xs font-bold uppercase tracking-widest hover:bg-[#00ffff] hover:text-black transition-all"
              >
                Reboot Sequence
              </button>
            </div>
          )}

          {/* Pause Overlay */}
          {isPaused && !isGameOver && (
            <div className="absolute inset-0 bg-[#000]/80 flex flex-col items-center justify-center z-20">
              <p className="text-[10px] tracking-[0.4em] text-[#444] uppercase mb-2">System Status</p>
              <h2 className="text-[#00ffff] text-2xl font-bold font-mono tracking-widest mb-2">PAUSED</h2>
            </div>
          )}
        </div>

        <div className="mt-6 text-[10px] uppercase tracking-[0.2em] text-[#666] text-center w-full max-w-sm">
          Inputs: <span className="text-[#00ffff]">Arrows/WASD</span> &middot; Halt: <span className="text-[#ff00ff]">Space</span>
        </div>
      </div>

      {/* Desktop Right Sidebar: Score & Stats (Hidden on Mobile) */}
      <aside className="hidden xl:flex w-64 flex-col justify-center py-12 shrink-0 h-[500px]">
        <div className="text-right mb-12">
          <p className="text-[10px] uppercase tracking-widest text-[#666] mb-1">Score</p>
          <p className="text-7xl font-black italic text-white leading-none">{score}</p>
          <div className="h-1 w-full bg-[#ff00ff] mt-4 shadow-[0_0_10px_#ff00ff]"></div>
        </div>

        <div className="space-y-8">
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-widest text-[#666] mb-1">Best</p>
            <p className="text-4xl font-bold font-mono text-[#00ffff]">{String(highScore).padStart(4, '0')}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-widest text-[#666] mb-1">Status</p>
            <p className="text-xl font-bold font-mono text-white">
              {isGameOver ? 'CRASHED' : isPaused ? 'HALTED' : 'ACTIVE'}
            </p>
          </div>
        </div>
      </aside>

    </div>
  );
}
