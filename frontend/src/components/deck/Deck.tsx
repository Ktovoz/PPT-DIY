import { type ComponentType } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSlideDeck } from '@/hooks/useSlideDeck';
import { useKeyboardNav } from '@/hooks/useKeyboardNav';
import { useFullscreen } from '@/hooks/useFullscreen';
import { DeckProvider } from '@/contexts/DeckContext';
import { SlideNavigator } from './SlideNavigator';
import { SlideCounter } from './SlideCounter';
import { ProgressBar } from './ProgressBar';
import { FullscreenButton } from './FullscreenButton';

interface DeckProps {
  slides: ComponentType[];
}

export function Deck({ slides }: DeckProps) {
  const deck = useSlideDeck(slides.length);
  const { toggle: toggleFullscreen } = useFullscreen();

  useKeyboardNav({
    next: deck.next,
    prev: deck.prev,
    goTo: deck.goTo,
    total: deck.total,
    toggleFullscreen,
  });

  const CurrentSlide = slides[deck.index]!;

  return (
    <DeckProvider value={deck}>
      <ProgressBar />
      <SlideNavigator />
      <SlideCounter />

      <AnimatePresence mode="wait">
        <motion.div
          key={deck.index}
          initial={{ opacity: 0, x: deck.direction > 0 ? 80 : -80, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: deck.direction > 0 ? -80 : 80, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed inset-0"
        >
          <CurrentSlide />
        </motion.div>
      </AnimatePresence>

      <FullscreenButton />
    </DeckProvider>
  );
}
