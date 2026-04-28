import { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Drive (Synthwave)",
    artist: "AI Musician Alpha",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Cyberpunk City",
    artist: "Neural Nexus",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Digital Dreams",
    artist: "The Algorithms",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error("Playback failed:", e);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = useCallback(() => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  }, []);

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-sm xl:max-w-none mx-auto h-full">
      <div className="p-4 border-l-2 border-[#ff00ff] bg-[#111]/50 shrink-0">
        <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#666] mb-4">Now Playing</h2>
        <div className="flex flex-col gap-1 w-full overflow-hidden">
          <p className="font-bold text-lg leading-tight text-[#00ffff] truncate">{currentTrack.title}</p>
          <p className="text-xs text-[#888] truncate">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-6 bg-[#0a0a0a] border border-[#222] shrink-0">
        <div className="flex items-center gap-8 mb-6">
          <button 
            onClick={prevTrack}
            className="text-[#666] hover:text-white transition-colors"
          >
            <SkipBack className="w-6 h-6" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-14 h-14 rounded-full border-2 border-[#00ffff] flex items-center justify-center text-[#00ffff] shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:bg-[#00ffff] hover:text-black transition-colors"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current translate-x-0.5" />}
          </button>

          <button 
            onClick={nextTrack}
            className="text-[#666] hover:text-white transition-colors"
          >
            <SkipForward className="w-6 h-6" />
          </button>
        </div>

        <div className="w-full">
          <div className="h-1 w-full bg-[#222] mb-3">
            <div className={`h-full bg-[#ff00ff] transition-all duration-1000 ${isPlaying ? 'w-1/2' : 'w-0'}`}></div>
          </div>
          <div className="flex justify-between text-[10px] font-mono text-[#444]">
            <span>{isPlaying ? '01:12' : '00:00'}</span>
            <span>03:42</span>
          </div>
        </div>
      </div>

      <div className="flex-1 hidden xl:block overflow-y-auto">
        <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#666] mb-4">Playlist</h2>
        <div className="space-y-4">
          {TRACKS.map((track, idx) => (
            <div 
              key={track.id} 
              className={`flex items-center gap-3 cursor-pointer transition-opacity ${currentTrackIndex === idx ? 'opacity-100' : 'opacity-50 hover:opacity-80'}`}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
            >
              <div className="w-10 h-10 bg-[#222] flex items-center justify-center text-xs italic shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <div className="min-w-0">
                <p className={`text-sm font-bold truncate ${currentTrackIndex === idx ? 'text-[#00ffff]' : 'text-white'}`}>{track.title}</p>
                <p className="text-[10px] text-[#555] truncate">{track.artist}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={nextTrack}
        loop={false}
      />
    </div>
  );
}
