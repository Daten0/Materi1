import { Lock, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { LessonSection } from '@/data/lessonContent';

interface LessonCardProps {
  lesson: LessonSection;
  isCompleted: boolean;
  isLocked: boolean;
  isActive: boolean;
  index: number;
  onClick: () => void;
  onHover: () => void;
}

export const LessonCard = ({
  lesson,
  isCompleted,
  isLocked,
  isActive,
  index,
  onClick,
  onHover,
}: LessonCardProps) => {
  return (
    <button
      onClick={onClick}
      onMouseEnter={onHover}
      disabled={isLocked}
      className={`w-full text-left transition-all duration-300 animate-slide-up ${
        isLocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div
        className={`game-card pixel-border relative overflow-hidden ${
          isActive 
            ? 'border-primary glow-primary' 
            : isCompleted 
              ? 'border-accent/50' 
              : ''
        }`}
      >
        {/* Shimmer effect for active */}
        {isActive && (
          <div className="absolute inset-0 shimmer opacity-20 pointer-events-none" />
        )}

        <div className="flex items-start gap-3 md:gap-4">
          {/* Icon */}
          <div 
            className={`w-12 h-12 md:w-16 md:h-16 rounded-xl flex items-center justify-center text-2xl md:text-3xl shrink-0 ${
              isCompleted 
                ? 'bg-accent/20' 
                : isLocked 
                  ? 'bg-muted' 
                  : 'bg-primary/20'
            }`}
          >
            {isLocked ? (
              <Lock className="w-5 h-5 md:w-6 md:h-6 text-muted-foreground" />
            ) : (
              <span className={isActive ? 'float' : ''}>{lesson.icon}</span>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] md:text-xs font-pixel text-secondary">
                Level {lesson.level}
              </span>
              {isCompleted && (
                <CheckCircle2 className="w-4 h-4 text-accent" />
              )}
            </div>

            <h3 className="font-bold text-sm md:text-base text-foreground mb-1 truncate">
              {lesson.title}
            </h3>
            
            <p className="text-[10px] md:text-xs text-muted-foreground mb-2">
              {lesson.titleEn}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-primary" />
                <span className="text-[10px] md:text-xs font-bold text-primary">
                  +{lesson.xpReward} XP
                </span>
              </div>

              {!isLocked && (
                <ChevronRight 
                  className={`w-4 h-4 md:w-5 md:h-5 transition-transform ${
                    isActive ? 'translate-x-1 text-primary' : 'text-muted-foreground'
                  }`} 
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </button>
  );
};
