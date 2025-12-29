import { useState, useCallback, useEffect } from 'react';
import { lessonSections, getTotalXP, getMaxLevel } from '@/data/lessonContent';
import { useAudio } from '@/hooks/useAudio';
import { ProgressHeader } from '@/components/ProgressHeader';
import { LessonCard } from '@/components/LessonCard';
import { LessonDetail } from '@/components/LessonDetail';
import { AudioControls } from '@/components/AudioControls';
import { InsertionSortGame } from '@/components/InsertionSortGame';
import { Sparkles, Rocket, BookOpen } from 'lucide-react';
// Add this comment to the top of the file
// This component is the main page of the application
// It displays the progress header, lesson cards, and lesson detail
// It also handles user interactions such as clicking on lessons, completing lessons, and playing games

const Index = () => {
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const [activeLesson, setActiveLesson] = useState<string | null>(null);
  const [currentXP, setCurrentXP] = useState(0);
  
  const {
    isMusicPlaying,
    isSoundEnabled,
    volume,
    setVolume,
    toggleMusic,
    toggleSound,
    playSound,
  } = useAudio();

  // Calculate current level based on completed lessons
  const calculateLevel = useCallback(() => {
    if (completedLessons.size === 0) return 1;
    const maxCompletedLevel = Math.max(
      ...Array.from(completedLessons).map(id => {
        const lesson = lessonSections.find(l => l.id === id);
        return lesson?.level || 1;
      })
    );
    return Math.min(maxCompletedLevel + 1, getMaxLevel());
  }, [completedLessons]);

  const currentLevel = calculateLevel();
  const totalXP = getTotalXP();

  // Check if a lesson is locked
  const isLessonLocked = useCallback((lessonLevel: number) => {
    return lessonLevel > currentLevel;
  }, [currentLevel]);

  // Handle lesson click
  const handleLessonClick = useCallback((lessonId: string) => {
    const lesson = lessonSections.find(l => l.id === lessonId);
    if (lesson && !isLessonLocked(lesson.level)) {
      playSound('click');
      setActiveLesson(lessonId);
    }
  }, [isLessonLocked, playSound]);

  // Handle lesson complete
  const handleLessonComplete = useCallback((lessonId: string) => {
    const lesson = lessonSections.find(l => l.id === lessonId);
    if (lesson && !completedLessons.has(lessonId)) {
      playSound('levelUp');
      setCompletedLessons(prev => new Set([...prev, lessonId]));
      setCurrentXP(prev => prev + lesson.xpReward);
    }
  }, [completedLessons, playSound]);

  // Handle game success
  const handleGameSuccess = useCallback(() => {
    playSound('complete');
  }, [playSound]);

  // Close lesson detail
  const handleCloseDetail = useCallback(() => {
    playSound('click');
    setActiveLesson(null);
  }, [playSound]);

  // Get active lesson data
  const activeLessonData = activeLesson 
    ? lessonSections.find(l => l.id === activeLesson) 
    : null;

  return (
    <div className="min-h-screen bg-background">
      <ProgressHeader
        currentXP={currentXP}
        totalXP={totalXP}
        completedLessons={completedLessons.size}
        totalLessons={lessonSections.length}
        currentLevel={currentLevel}
      />

      <main className="container py-6 md:py-8">
        {/* Welcome Section */}
        <section className="mb-8 md:mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs md:text-sm font-medium text-primary">
              Welcome, Learner!
            </span>
          </div>
          
          <h2 className="font-pixel text-lg md:text-2xl text-foreground mb-3 text-glow animate-slide-up">
            Berpikir Komputasional
          </h2>
          
          <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto animate-slide-up" style={{ animationDelay: '100ms' }}>
            Selamat datang di petualangan belajar! Kuasai konsep-konsep computational thinking 
            dengan cara yang menyenangkan. 🎮
          </p>
        </section>

        {/* Lessons Grid */}
        <section className="mb-8 md:mb-12">
          <div className="flex items-center gap-2 mb-4 md:mb-6">
            <BookOpen className="w-5 h-5 text-accent" />
            <h3 className="font-bold text-base md:text-lg text-foreground">
              Materi Pembelajaran
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {lessonSections.map((lesson, index) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                isCompleted={completedLessons.has(lesson.id)}
                isLocked={isLessonLocked(lesson.level)}
                isActive={activeLesson === lesson.id}
                index={index}
                onClick={() => handleLessonClick(lesson.id)}
                onHover={() => playSound('hover')}
              />
            ))}
          </div>
        </section>

        {/* Mini Game Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4 md:mb-6">
            <Rocket className="w-5 h-5 text-secondary" />
            <h3 className="font-bold text-base md:text-lg text-foreground">
              Latihan Interaktif
            </h3>
          </div>

          <InsertionSortGame
            onSuccess={handleGameSuccess}
            onInteraction={() => playSound('click')}
          />
        </section>

        {/* Completion Message */}
        {completedLessons.size === lessonSections.length && (
          <section className="text-center py-8 animate-scale-in">
            <div className="game-card pixel-border inline-block p-6 md:p-8">
              <div className="text-5xl md:text-6xl mb-4">🏆</div>
              <h3 className="font-pixel text-sm md:text-base text-primary mb-2">
                Quest Complete!
              </h3>
              <p className="text-sm text-muted-foreground">
                Selamat! Kamu telah menyelesaikan semua materi.
              </p>
            </div>
          </section>
        )}
      </main>

      {/* Audio Controls */}
      <AudioControls
        isMusicPlaying={isMusicPlaying}
        isSoundEnabled={isSoundEnabled}
        volume={volume}
        onToggleMusic={toggleMusic}
        onToggleSound={toggleSound}
        onVolumeChange={setVolume}
        onInteraction={() => playSound('click')}
      />

      {/* Lesson Detail Modal */}
      {activeLessonData && (
        <LessonDetail
          lesson={activeLessonData}
          isCompleted={completedLessons.has(activeLessonData.id)}
          onComplete={() => handleLessonComplete(activeLessonData.id)}
          onClose={handleCloseDetail}
          onInteraction={() => playSound('click')}
        />
      )}
    </div>
  );
};

export default Index;
