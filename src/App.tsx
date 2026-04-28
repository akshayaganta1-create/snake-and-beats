import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="h-screen bg-[#050505] text-[#e0e0e0] font-sans flex flex-col overflow-hidden border-8 border-[#111]">
      {/* Header */}
      <header className="h-20 border-b border-[#222] flex items-center justify-between px-6 md:px-10 bg-[#080808] shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-3 h-3 rounded-full bg-[#ff00ff] shadow-[0_0_10px_#ff00ff]"></div>
          <h1 className="text-xl md:text-2xl font-black tracking-tighter uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-[#00ffff] to-[#ff00ff]">
            Neon Snake v1.0
          </h1>
        </div>
        <div className="hidden md:flex gap-8 md:gap-12 font-mono text-xs tracking-widest text-[#666] uppercase">
          <div>Mode: <span className="text-[#00ffff]">Infinite_Pulse</span></div>
          <div>Audio: <span className="text-[#ff00ff]">High_Fidelity</span></div>
          <div className="hidden lg:block">Latency: <span className="text-white">0.4ms</span></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col xl:flex-row p-4 md:p-8 gap-8 overflow-y-auto xl:overflow-hidden">
        {/* Left Sidebar: Music */}
        <aside className="w-full xl:w-72 shrink-0">
           <MusicPlayer />
        </aside>

        {/* Center: Game Window */}
        <section className="flex-1 flex justify-center items-center relative min-h-[550px]">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#00ffff] text-black px-4 py-1 text-[10px] font-bold uppercase tracking-widest hidden xl:block z-10 shadow-[0_0_10px_#00ffff]">
            Game Viewport
          </div>
          <SnakeGame />
        </section>

      </main>

      {/* Footer Controls */}
      <footer className="h-16 bg-[#0a0a0a] border-t border-[#222] flex items-center justify-center px-10 gap-10 shrink-0 hidden md:flex">
         <div className="text-[10px] uppercase tracking-[0.4em] text-[#444]">
          System Status: <span className="text-[#00ff00] font-mono">SCANNING_INPUTS...</span>
        </div>
      </footer>
    </div>
  );
}
