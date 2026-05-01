import { Slide } from '@/components/deck/Slide';

export default function SlideTitle() {
  return (
    <Slide variant="minimal">
      {/* Main title with glow */}
      <div className="relative">
        <div className="absolute -inset-16 bg-primary/20 blur-3xl rounded-full opacity-70 animate-[pulse-slow_8s_ease-in-out_infinite]" />
        <div className="relative text-8xl font-extrabold leading-tight tracking-tight bg-gradient-to-br from-primary to-chart-2 bg-clip-text text-transparent py-4">
          Demo Platform
        </div>
      </div>

      <div className="h-10" />

      {/* Subtitle */}
      <p className="text-6xl text-foreground/80 font-bold tracking-wide">
        Project Presentation
      </p>

      <div className="h-20" />

      {/* Author */}
      <div className="flex items-baseline gap-6">
        <span className="text-sm tracking-widest uppercase text-muted-foreground/50">Author</span>
        <span className="text-3xl text-muted-foreground font-medium">Demo Team</span>
      </div>

      <div className="h-6" />

      {/* Navigation hint */}
      <p className="text-sm text-muted-foreground/30">
        Press <kbd className="glass px-2 py-1 text-xs mx-1">→</kbd> or click the right side of the screen to continue
      </p>
    </Slide>
  );
}
