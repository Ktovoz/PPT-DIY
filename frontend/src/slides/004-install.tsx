import { Slide } from '@/components/deck/Slide';
import { Terminal, Package, ArrowDown } from 'lucide-react';

export default function SlideHowToInstall() {
  return (
    <Slide variant="minimal">
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center py-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
        {/* Title */}
        <div className="flex flex-col items-center text-center">
          <h2 className="text-6xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent drop-shadow-sm">
            How to Install
          </h2>
          <div className="h-8" />
          <p className="text-xl text-muted-foreground">
            2 steps to get started
          </p>
          <div className="h-6" />
          <div className="h-1.5 w-24 bg-gradient-to-r from-primary to-chart-2 rounded-full opacity-80" />
        </div>

        <div className="h-16" />

        {/* Step 1 */}
        <div className="w-full glass-card !py-6 !px-8">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-chart-1/10 text-chart-1">
              <Package className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-foreground">Step 1 — Install dependencies</span>
          </div>
          <div className="h-5" />
          <div className="bg-background/80 rounded-lg p-4 font-mono text-lg text-chart-2">
            <span className="text-muted-foreground/50">$ </span>cd frontend && npm install
          </div>
        </div>

        <div className="h-6" />

        <ArrowDown className="h-6 w-6 text-muted-foreground/30" />

        <div className="h-6" />

        {/* Step 2 */}
        <div className="w-full glass-card !py-6 !px-8">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-chart-2/10 text-chart-2">
              <Terminal className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-foreground">Step 2 — Start development server</span>
          </div>
          <div className="h-5" />
          <div className="bg-background/80 rounded-lg p-4 font-mono text-lg text-chart-2">
            <span className="text-muted-foreground/50">$ </span>npm run dev
          </div>
        </div>

        <div className="h-12" />

        {/* Footer note */}
        <p className="text-base text-muted-foreground/60 text-center">
          That's it — your presentation is ready
        </p>
      </div>
    </Slide>
  );
}
