import type { ReactNode } from 'react';

export interface SlideProps {
  children: ReactNode;
  variant?: 'glass' | 'liquid' | 'minimal';
  className?: string;
}
