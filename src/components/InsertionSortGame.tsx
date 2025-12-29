import { useState, useCallback } from 'react';
import { Shuffle, RotateCcw, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InsertionSortGameProps {
  onSuccess: () => void;
  onInteraction: () => void;
}

export const InsertionSortGame = ({ onSuccess, onInteraction }: InsertionSortGameProps) => {
  const [numbers, setNumbers] = useState([5, 2, 8, 1, 9]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [moves, setMoves] = useState(0);

  const isSorted = useCallback((arr: number[]) => {
    return arr.every((val, i) => i === 0 || arr[i - 1] <= val);
  }, []);

  const handleNumberClick = (index: number) => {
    onInteraction();
    
    if (isComplete) return;

    if (selectedIndex === null) {
      setSelectedIndex(index);
    } else {
      // Swap numbers
      const newNumbers = [...numbers];
      [newNumbers[selectedIndex], newNumbers[index]] = [newNumbers[index], newNumbers[selectedIndex]];
      setNumbers(newNumbers);
      setSelectedIndex(null);
      setMoves(m => m + 1);

      // Check if sorted
      if (isSorted(newNumbers)) {
        setIsComplete(true);
        onSuccess();
      }
    }
  };

  const shuffle = () => {
    onInteraction();
    const shuffled = [...numbers].sort(() => Math.random() - 0.5);
    // Make sure it's not already sorted
    if (isSorted(shuffled)) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }
    setNumbers(shuffled);
    setIsComplete(false);
    setSelectedIndex(null);
    setMoves(0);
  };

  const reset = () => {
    onInteraction();
    setNumbers([5, 2, 8, 1, 9]);
    setIsComplete(false);
    setSelectedIndex(null);
    setMoves(0);
  };

  return (
    <div className="game-card pixel-border p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-pixel text-xs md:text-sm text-primary">
          🎮 Mini Game: Sort It!
        </h3>
        <span className="text-xs text-muted-foreground">
          Moves: {moves}
        </span>
      </div>

      <p className="text-xs md:text-sm text-muted-foreground mb-4">
        Tap dua angka untuk menukar posisinya. Urutkan dari kecil ke besar!
      </p>

      {/* Numbers display */}
      <div className="flex items-center justify-center gap-2 md:gap-3 mb-6">
        {numbers.map((num, index) => (
          <button
            key={index}
            onClick={() => handleNumberClick(index)}
            disabled={isComplete}
            className={`w-12 h-12 md:w-16 md:h-16 rounded-xl font-pixel text-lg md:text-xl transition-all duration-200 ${
              selectedIndex === index
                ? 'bg-primary text-primary-foreground scale-110 glow-primary'
                : isComplete
                  ? 'bg-accent/20 text-accent border-2 border-accent'
                  : 'bg-muted text-foreground hover:bg-muted/80 hover:scale-105'
            } ${isComplete ? '' : 'cursor-pointer active:scale-95'}`}
          >
            {num}
          </button>
        ))}
      </div>

      {/* Hint */}
      {!isComplete && selectedIndex !== null && (
        <div className="flex items-center justify-center gap-2 mb-4 text-xs text-primary animate-fade-in">
          <ArrowRight className="w-4 h-4" />
          <span>Pilih angka lain untuk ditukar</span>
        </div>
      )}

      {/* Success message */}
      {isComplete && (
        <div className="flex items-center justify-center gap-2 mb-4 p-3 rounded-lg bg-accent/20 text-accent animate-scale-in">
          <CheckCircle2 className="w-5 h-5" />
          <span className="font-bold text-sm">
            Berhasil! Diselesaikan dalam {moves} langkah
          </span>
        </div>
      )}

      {/* Controls */}
      <div className="flex gap-2">
        <Button
          onClick={shuffle}
          variant="outline"
          className="flex-1 text-xs md:text-sm"
        >
          <Shuffle className="w-4 h-4 mr-2" />
          Acak
        </Button>
        <Button
          onClick={reset}
          variant="outline"
          className="flex-1 text-xs md:text-sm"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset
        </Button>
      </div>
    </div>
  );
};
