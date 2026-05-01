import { Deck } from '@/components/deck/Deck';
import { LiquidBackground } from '@/components/liquid/LiquidBackground';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { slides } from '@/slides';

export default function App() {
  return (
    <>
      <LiquidBackground />
      <ThemeToggle />
      <Deck slides={slides} />
    </>
  );
}
