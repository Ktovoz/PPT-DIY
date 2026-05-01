import { Slide } from '@/components/deck/Slide';

export default function SlideEnd() {
  return (
    <Slide variant="minimal">
      {/* Main title with glow */}
      <div className="relative">
        <div className="absolute -inset-16 bg-primary/20 blur-3xl rounded-full opacity-70 animate-[pulse-slow_8s_ease-in-out_infinite]" />
        <div className="relative text-8xl font-extrabold leading-tight tracking-tight bg-gradient-to-br from-primary to-chart-2 bg-clip-text text-transparent py-4">
          Thank You
        </div>
      </div>

      <div className="h-10" />

      <p className="text-6xl text-foreground/80 font-bold tracking-wide">
        Q & A
      </p>

      <div className="h-20" />

      <p className="text-lg text-muted-foreground/50 tracking-wider">
        Demo Project — All Rights Reserved
      </p>
    </Slide>
  );
}
