import { createContext, useContext } from 'react';

export interface DeckContextType {
  index: number;
  total: number;
  isFirst: boolean;
  isLast: boolean;
  next: () => void;
  prev: () => void;
  goTo: (n: number) => void;
}

const DeckContext = createContext<DeckContextType | null>(null);

export const DeckProvider = DeckContext.Provider;

export function useDeck() {
  const ctx = useContext(DeckContext);
  if (!ctx) throw new Error('useDeck must be used within <Deck>');
  return ctx;
}
