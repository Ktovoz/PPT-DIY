import { Slide } from '@/components/deck/Slide';
import { MessageSquare, Wrench, Shield, Database, RefreshCw, Lock } from 'lucide-react';

export default function SlideEngineering() {
  const components = [
    {
      icon: MessageSquare,
      title: 'Declarative Slides',
      desc: 'Each slide is a React component — easy to compose, reuse, and maintain',
      color: 'text-chart-1',
      bg: 'bg-chart-1/10',
    },
    {
      icon: Wrench,
      title: 'Build Tools',
      desc: 'Vite + TypeScript + Tailwind — modern toolchain for fast development',
      color: 'text-chart-2',
      bg: 'bg-chart-2/10',
    },
    {
      icon: Shield,
      title: 'Theme System',
      desc: 'Light/dark mode with CSS variables, no runtime style injection',
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      icon: Database,
      title: 'Auto-Discovery',
      desc: 'New slides are picked up automatically via import.meta.glob — no registry',
      color: 'text-chart-4',
      bg: 'bg-chart-4/10',
    },
    {
      icon: RefreshCw,
      title: 'Live Reload',
      desc: 'HMR-enabled development — edit a slide and see changes instantly',
      color: 'text-chart-1',
      bg: 'bg-chart-1/10',
    },
    {
      icon: Lock,
      title: 'Export Pipeline',
      desc: 'Puppeteer-based PPT export with deterministic screenshot capture',
      color: 'text-chart-2',
      bg: 'bg-chart-2/10',
    },
  ];

  return (
    <Slide variant="minimal">
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center py-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
        {/* Title */}
        <div className="flex flex-col items-center text-center">
          <h2 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent drop-shadow-sm">
            Engineering
          </h2>
          <div className="h-8" />
          <p className="text-xl text-muted-foreground">
            Architecture and engineering best practices behind the presentation engine
          </p>
          <div className="h-6" />
          <div className="h-1.5 w-24 bg-gradient-to-r from-primary to-chart-2 rounded-full opacity-80" />
        </div>

        <div className="h-10" />

        {/* Core Philosophy */}
        <div className="!py-5 !px-8 max-w-4xl w-full text-center">
          <span className="text-sm tracking-widest uppercase text-muted-foreground/60">Core Philosophy</span>
          <div className="h-3" />
          <span className="text-3xl font-extrabold text-foreground">
            Write Once, Present Anywhere
          </span>
          <div className="h-3" />
          <span className="text-lg text-muted-foreground">Declarative slides with a powerful export pipeline — from dev server to PPT in one command</span>
        </div>

        <div className="h-10" />

        {/* Engineering Components */}
        <div className="w-full">
          <div className="text-center mb-6">
            <span className="text-sm tracking-widest uppercase text-muted-foreground/60">Key Components</span>
          </div>
          <div className="grid grid-cols-3 gap-6 w-full">
            {components.map((c) => (
              <div key={c.title} className="transparent-card !py-5 !px-5 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group">
                <div className={`p-4 rounded-xl ${c.bg} mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <c.icon className={`h-7 w-7 ${c.color}`} />
                </div>
                <div className="text-xl font-bold text-foreground mb-2">{c.title}</div>
                <div className="text-base text-muted-foreground !leading-8">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  );
}
