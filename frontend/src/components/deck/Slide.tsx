import { cn } from '@/lib/utils';
import type { SlideProps } from '@/types/slide';

const variantStyles = {
  glass: 'glass-card',
  liquid: 'liquid-panel',
  minimal: '',
};

export function Slide({ children, variant = 'glass', className }: SlideProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center',
        'w-full h-screen px-16 py-12',
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </div>
  );
}
