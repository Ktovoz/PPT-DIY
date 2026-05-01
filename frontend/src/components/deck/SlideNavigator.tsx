import { useDeck } from '@/contexts/DeckContext';

export function SlideNavigator() {
  const { prev, next, isFirst, isLast } = useDeck();

  return (
    <div className="fixed inset-0 z-40 flex" aria-hidden="true">
      <div
        className="w-1/2 h-full cursor-w-resize"
        onClick={isFirst ? undefined : prev}
        style={{ pointerEvents: isFirst ? 'none' : 'auto' }}
      />
      <div
        className="w-1/2 h-full cursor-e-resize"
        onClick={isLast ? undefined : next}
        style={{ pointerEvents: isLast ? 'none' : 'auto' }}
      />
    </div>
  );
}
