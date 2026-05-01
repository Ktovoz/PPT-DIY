import { useDeck } from '@/contexts/DeckContext';

export function ProgressBar() {
  const { index, total } = useDeck();
  const progress = ((index + 1) / total) * 100;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-border/30">
      <div
        className="h-full bg-primary transition-all duration-500 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
