import { Star, Zap, Trophy } from 'lucide-react';

interface ProgressHeaderProps {
  currentXP: number;
  totalXP: number;
  completedLessons: number;
  totalLessons: number;
  currentLevel: number;
}

export const ProgressHeader = ({
  currentXP,
  totalXP,
  completedLessons,
  totalLessons,
  currentLevel,
}: ProgressHeaderProps) => {
  const progressPercent = (currentXP / totalXP) * 100;

  return (
    <header className="sticky top-0 z-40 backdrop-blur-lg bg-background/80 border-b border-border">
      <div className="container py-3 md:py-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Title */}
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/20 flex items-center justify-center float">
              <span className="text-xl md:text-2xl">🎮</span>
            </div>
            <div>
              <h1 className="font-pixel text-xs md:text-sm text-primary text-glow">
                Computational Quest
              </h1>
              <p className="text-[10px] md:text-xs text-muted-foreground">
                Sistem Operasi - Pertemuan 1
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-3 md:gap-6">
            {/* Level Badge */}
            <div className="level-badge pixel-border-sm">
              <Trophy className="w-3 h-3" />
              <span>LVL {currentLevel}</span>
            </div>

            {/* XP Progress */}
            <div className="flex-1 md:flex-none md:w-48">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1">
                  <Zap className="w-3 h-3 md:w-4 md:h-4 text-primary" />
                  <span className="text-[10px] md:text-xs font-bold text-primary">
                    {currentXP} XP
                  </span>
                </div>
                <span className="text-[10px] md:text-xs text-muted-foreground">
                  / {totalXP}
                </span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Lessons Counter */}
            <div className="flex items-center gap-1 md:gap-2">
              <Star className="w-4 h-4 md:w-5 md:h-5 text-accent" />
              <span className="text-xs md:text-sm font-bold">
                <span className="text-accent">{completedLessons}</span>
                <span className="text-muted-foreground">/{totalLessons}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
