import { useDeck } from '@/contexts/DeckContext';

export function SlideCounter() {
  const { index, total } = useDeck();

  return (
    <div className="fixed bottom-6 right-6 z-50 glass px-3 py-1.5 text-sm font-medium text-muted-foreground select-none">
      {index + 1} / {total}
    </div>
  );
}
