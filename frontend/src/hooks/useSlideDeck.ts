import { useState, useCallback } from 'react';

export function useSlideDeck(total: number) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setIndex(i => {
      if (i >= total - 1) return i;
      setDirection(1);
      return i + 1;
    });
  }, [total]);

  const prev = useCallback(() => {
    setIndex(i => {
      if (i <= 0) return i;
      setDirection(-1);
      return i - 1;
    });
  }, [total]);

  const goTo = useCallback((n: number) => {
    setIndex(i => {
      const target = Math.max(0, Math.min(n, total - 1));
      setDirection(target > i ? 1 : -1);
      return target;
    });
  }, [total]);

  return {
    index,
    direction,
    next,
    prev,
    goTo,
    total,
    isFirst: index === 0,
    isLast: index === total - 1,
  };
}
