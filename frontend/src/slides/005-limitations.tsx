import { Slide } from '@/components/deck/Slide';
import { AlertTriangle, Clock, Lock, TrendingDown, ArrowRightToLine } from 'lucide-react';

export default function SlideLimitations() {
  const limitations = [
    {
      icon: Clock,
      title: 'Rendering Latency',
      desc: 'Complex animations and heavy content may cause frame drops during slide transitions on lower-end devices',
      color: 'text-chart-2',
      bg: 'bg-chart-2/10',
    },
    {
      icon: ArrowRightToLine,
      title: 'Context Length',
      desc: 'Exporting very large decks (50+ slides) with high-resolution images may hit memory limits in headless Chromium',
      color: 'text-chart-1',
      bg: 'bg-chart-1/10',
    },
    {
      icon: AlertTriangle,
      title: 'Error Handling',
      desc: 'Network failures during font loading or asset fetching can cause layout shifts in exported screenshots',
      color: 'text-chart-4',
      bg: 'bg-chart-4/10',
    },
    {
      icon: Lock,
      title: 'Theming Constraints',
      desc: 'Custom fonts and advanced CSS features may not render identically across all operating systems',
      color: 'text-chart-1',
      bg: 'bg-chart-1/10',
    },
    {
      icon: TrendingDown,
      title: 'Scalability',
      desc: 'Real-time collaboration and concurrent editing are not yet supported in the current architecture',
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
            Limitations
          </h2>
          <div className="h-8" />
          <p className="text-xl text-muted-foreground">
            Current constraints and areas for improvement
          </p>
          <div className="h-6" />
          <div className="h-1.5 w-24 bg-gradient-to-r from-primary to-chart-2 rounded-full opacity-80" />
        </div>

        <div className="h-16" />

        {/* Limitations Grid */}
        <div className="grid grid-cols-3 gap-6 w-full">
          {limitations.slice(0, 3).map((l) => (
            <div key={l.title} className="transparent-card !py-6 !px-5 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group">
              <div className={`p-4 rounded-xl ${l.bg} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <l.icon className={`h-7 w-7 ${l.color}`} />
              </div>
              <div className="text-xl font-bold text-foreground mb-2">{l.title}</div>
              <div className="text-base text-muted-foreground !leading-8">{l.desc}</div>
            </div>
          ))}
        </div>

        <div className="h-6" />

        <div className="grid grid-cols-2 gap-6 w-full max-w-[calc(66.666%+0.75rem)]">
          {limitations.slice(3).map((l) => (
            <div key={l.title} className="transparent-card !py-6 !px-5 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group">
              <div className={`p-4 rounded-xl ${l.bg} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <l.icon className={`h-7 w-7 ${l.color}`} />
              </div>
              <div className="text-xl font-bold text-foreground mb-2">{l.title}</div>
              <div className="text-base text-muted-foreground !leading-8">{l.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  );
}
