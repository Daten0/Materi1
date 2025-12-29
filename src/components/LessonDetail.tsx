import { X, CheckCircle, Sparkles, ArrowRight, BookOpen } from 'lucide-react';
import { LessonSection } from '@/data/lessonContent';
import { Button } from '@/components/ui/button';

interface LessonDetailProps {
  lesson: LessonSection;
  isCompleted: boolean;
  onComplete: () => void;
  onClose: () => void;
  onInteraction: () => void;
}

export const LessonDetail = ({
  lesson,
  isCompleted,
  onComplete,
  onClose,
  onInteraction,
}: LessonDetailProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={() => {
          onInteraction();
          onClose();
        }}
      />

      {/* Modal */}
      <div className="relative w-full md:max-w-2xl max-h-[85vh] md:max-h-[80vh] overflow-hidden animate-scale-in">
        <div className="game-card pixel-border rounded-b-none md:rounded-b-xl overflow-hidden">
          {/* Header */}
          <div className="sticky top-0 bg-card/95 backdrop-blur-sm border-b border-border p-4 md:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-primary/20 flex items-center justify-center text-2xl md:text-3xl float">
                  {lesson.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] md:text-xs font-pixel text-secondary">
                      Level {lesson.level}
                    </span>
                    <span className="text-[10px] md:text-xs font-pixel text-primary">
                      +{lesson.xpReward} XP
                    </span>
                  </div>
                  <h2 className="font-bold text-lg md:text-xl text-foreground">
                    {lesson.title}
                  </h2>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    {lesson.titleEn}
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  onInteraction();
                  onClose();
                }}
                className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 md:p-6 overflow-y-auto max-h-[50vh] md:max-h-[45vh] custom-scrollbar">
            {/* Description */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-4 h-4 text-accent" />
                <h3 className="font-bold text-sm md:text-base text-accent">
                  Penjelasan
                </h3>
              </div>
              <p className="text-sm md:text-base text-foreground/90 leading-relaxed">
                {lesson.content.description}
              </p>
            </div>

            {/* Key Points */}
            <div className="mb-6">
              <h3 className="font-bold text-sm md:text-base text-primary mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Poin Penting
              </h3>
              <div className="space-y-2">
                {lesson.content.keyPoints.map((point, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-2 p-2 md:p-3 rounded-lg bg-muted/50"
                  >
                    <span className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-pixel text-primary shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-xs md:text-sm text-foreground/80">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Steps if available */}
            {lesson.content.steps && (
              <div className="mb-6">
                <h3 className="font-bold text-sm md:text-base text-secondary mb-3 flex items-center gap-2">
                  <ArrowRight className="w-4 h-4" />
                  Langkah-langkah
                </h3>
                <div className="space-y-2">
                  {lesson.content.steps.map((step, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-2 p-2 md:p-3 rounded-lg bg-secondary/10 border border-secondary/20"
                    >
                      <span className="w-5 h-5 md:w-6 md:h-6 rounded bg-secondary/20 flex items-center justify-center text-xs font-bold text-secondary shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-xs md:text-sm text-foreground/80">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Example if available */}
            {lesson.content.example && (
              <div className="p-3 md:p-4 rounded-xl bg-accent/10 border border-accent/20">
                <h4 className="font-bold text-xs md:text-sm text-accent mb-2">
                  💡 Contoh:
                </h4>
                <p className="text-xs md:text-sm text-foreground/80 whitespace-pre-line">
                  {lesson.content.example}
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-card/95 backdrop-blur-sm border-t border-border p-4 md:p-6">
            <Button
              onClick={() => {
                onInteraction();
                onComplete();
              }}
              disabled={isCompleted}
              className={`w-full font-bold text-sm md:text-base py-5 md:py-6 ${
                isCompleted 
                  ? 'bg-accent text-accent-foreground' 
                  : 'bg-primary text-primary-foreground pulse-glow'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Selesai Dipelajari!
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Tandai Selesai (+{lesson.xpReward} XP)
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
