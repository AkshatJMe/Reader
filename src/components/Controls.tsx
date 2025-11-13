import { Play, Pause } from 'lucide-react';

interface ControlsProps {
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  disabled: boolean;
}

export function Controls({ isPlaying, onPlay, onPause, disabled }: ControlsProps) {
  return (
    <div className="flex justify-center">
      <button
        onClick={isPlaying ? onPause : onPlay}
        disabled={disabled}
        className={`
          flex items-center gap-3 px-8 py-4 rounded-full
          transition-all duration-300 transform
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 hover:shadow-lg'}
          ${
            isPlaying
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }
        `}
      >
        {isPlaying ? (
          <>
            <Pause className="w-6 h-6" fill="currentColor" />
            <span className="font-medium">Pause</span>
          </>
        ) : (
          <>
            <Play className="w-6 h-6" fill="currentColor" />
            <span className="font-medium">Play</span>
          </>
        )}
      </button>
    </div>
  );
}
