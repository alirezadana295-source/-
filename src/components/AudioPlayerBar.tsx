import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, X, RotateCcw, FastForward, Disc3 } from 'lucide-react';
import { Speech, MediaItem } from '../types';

interface AudioPlayerBarProps {
  currentTrack: Speech | MediaItem | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onClose: () => void;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  currentTrack,
  isPlaying,
  onTogglePlay,
  onClose
}) => {
  const [progress, setProgress] = useState(25);
  const [volume, setVolume] = useState(85);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 1.25 | 1.5 | 2>(1);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.3 * playbackSpeed));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed]);

  if (!currentTrack) return null;

  const durationStr = currentTrack.duration || '۳۲:۱۵';
  const speakerName =
    'speaker' in currentTrack && currentTrack.speaker
      ? currentTrack.speaker
      : 'آیت الله معصومی';

  const speedOptions: (1 | 1.25 | 1.5 | 2)[] = [1, 1.25, 1.5, 2];

  const cycleSpeed = () => {
    const currentIndex = speedOptions.indexOf(playbackSpeed);
    const nextIndex = (currentIndex + 1) % speedOptions.length;
    setPlaybackSpeed(speedOptions[nextIndex]);
  };

  return (
    <div
      id="floating-audio-player"
      className="fixed bottom-4 left-4 right-4 md:left-12 md:right-12 max-w-[1100px] mx-auto z-50 bg-[#00261b]/95 backdrop-blur-xl text-white rounded-2xl p-4 md:px-6 md:py-3.5 shadow-2xl border border-[#0b3d2e]/80 transition-all duration-300 animate-in slide-in-from-bottom-5"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-6">
        {/* Track info */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="w-10 h-10 rounded-xl bg-[#0b3d2e] flex items-center justify-center text-[#a9eecd] shrink-0 border border-white/10">
            <Disc3 className={`w-5 h-5 ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-bold text-white truncate max-w-[220px] md:max-w-[280px]">
              {currentTrack.title}
            </h4>
            <p className="text-xs text-[#a9eecd] truncate">{speakerName}</p>
          </div>
        </div>

        {/* Player controls & Progress */}
        <div className="flex-1 w-full max-w-xl flex flex-col gap-1.5 items-center">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setProgress((p) => Math.max(0, p - 5))}
              className="text-white/70 hover:text-white transition-colors"
              title="۵ ثانیه به عقب"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={onTogglePlay}
              id="audio-bar-play-toggle"
              className="w-10 h-10 rounded-full bg-[#a9eecd] text-[#00261b] flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
            </button>

            <button
              onClick={() => setProgress((p) => Math.min(100, p + 5))}
              className="text-white/70 hover:text-white transition-colors"
              title="۵ ثانیه به جلو"
            >
              <FastForward className="w-4 h-4" />
            </button>
          </div>

          {/* Progress Slider */}
          <div className="w-full flex items-center gap-3 text-[11px] text-white/60 font-mono">
            <span>{Math.floor((progress / 100) * 32)}:05</span>
            <div
              className="flex-1 h-1.5 bg-white/20 rounded-full cursor-pointer relative overflow-hidden group"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const newProgress = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
                setProgress(newProgress);
              }}
            >
              <div
                className="h-full bg-[#a9eecd] rounded-full transition-all group-hover:bg-[#acf1d0]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span>{durationStr}</span>
          </div>
        </div>

        {/* Speed, Volume, Close */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-end">
          <button
            onClick={cycleSpeed}
            id="audio-speed-btn"
            className="text-xs font-mono font-bold bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-md text-[#a9eecd] transition-colors"
            title="سرعت پخش"
          >
            {playbackSpeed}x
          </button>

          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="text-white/70 hover:text-white transition-colors"
            >
              {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(Number(e.target.value));
                if (isMuted) setIsMuted(false);
              }}
              className="w-16 h-1 bg-white/20 rounded-lg accent-[#a9eecd] cursor-pointer"
            />
          </div>

          <button
            onClick={onClose}
            id="audio-close-btn"
            className="p-1 text-white/50 hover:text-white rounded-lg transition-colors"
            title="بستن پلیر"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
