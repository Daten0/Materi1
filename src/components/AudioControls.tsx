import { Volume2, VolumeX, Music, Music2 } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

interface AudioControlsProps {
  isMusicPlaying: boolean;
  isSoundEnabled: boolean;
  volume: number;
  onToggleMusic: () => void;
  onToggleSound: () => void;
  onVolumeChange: (value: number) => void;
  onInteraction: () => void;
}

export const AudioControls = ({
  isMusicPlaying,
  isSoundEnabled,
  volume,
  onToggleMusic,
  onToggleSound,
  onVolumeChange,
  onInteraction,
}: AudioControlsProps) => {
  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50">
      <div className="game-card pixel-border-sm flex flex-col gap-3 p-3 md:p-4 min-w-[160px] md:min-w-[200px]">
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => {
              onInteraction();
              onToggleMusic();
            }}
            className={`p-2 rounded-lg transition-all duration-200 ${
              isMusicPlaying 
                ? 'bg-primary/20 text-primary glow-primary' 
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
            aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
          >
            {isMusicPlaying ? (
              <Music2 className="w-4 h-4 md:w-5 md:h-5" />
            ) : (
              <Music className="w-4 h-4 md:w-5 md:h-5" />
            )}
          </button>
          
          <button
            onClick={() => {
              onInteraction();
              onToggleSound();
            }}
            className={`p-2 rounded-lg transition-all duration-200 ${
              isSoundEnabled 
                ? 'bg-accent/20 text-accent glow-accent' 
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
            aria-label={isSoundEnabled ? 'Mute sounds' : 'Enable sounds'}
          >
            {isSoundEnabled ? (
              <Volume2 className="w-4 h-4 md:w-5 md:h-5" />
            ) : (
              <VolumeX className="w-4 h-4 md:w-5 md:h-5" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] md:text-xs text-muted-foreground font-medium">Vol</span>
          <Slider
            value={[volume * 100]}
            onValueChange={(v) => onVolumeChange(v[0] / 100)}
            max={100}
            step={5}
            className="flex-1"
          />
        </div>

        <p className="text-[8px] md:text-[10px] text-muted-foreground text-center font-pixel">
          {isMusicPlaying ? '♪ Lofi Playing' : 'Click to play'}
        </p>
      </div>
    </div>
  );
};
