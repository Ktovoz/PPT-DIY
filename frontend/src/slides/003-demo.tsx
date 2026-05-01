import { Slide } from '@/components/deck/Slide';
import { Monitor, Code2, ArrowRight, Search } from 'lucide-react';

export default function SlideDemo() {
  const steps = [
    {
      num: '1',
      title: 'Configure',
      desc: 'Set up your demo environment and slide content',
      color: 'text-chart-1',
      bg: 'bg-chart-1/10',
    },
    {
      num: '2',
      title: 'Preview',
      desc: 'View slides in real-time with live reload',
      color: 'text-chart-2',
      bg: 'bg-chart-2/10',
    },
    {
      num: '3',
      title: 'Export',
      desc: 'Generate PPT or HTML for sharing',
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
  ];

  return (
    <Slide variant="minimal">
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center py-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
        {/* Title */}
        <div className="flex flex-col items-center text-center">
          <h2 className="text-6xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent drop-shadow-sm">
            Live Demo
          </h2>
          <div className="h-8" />
          <p className="text-xl text-muted-foreground">
            Configure → Preview → Export — a streamlined slide workflow
          </p>
          <div className="h-6" />
          <div className="h-1.5 w-24 bg-gradient-to-r from-primary to-chart-2 rounded-full opacity-80" />
        </div>

        <div className="h-20" />

        {/* Demo Flow */}
        <div className="w-full flex items-center gap-4">
          {steps.map((step, i) => (
            <div key={step.num} className="flex-1 flex items-center">
              <div className="transparent-card flex-1 !py-8 !px-6 flex flex-col items-center text-center group transition-all duration-300 hover:-translate-y-2">
                <div className={`p-5 rounded-2xl ${step.bg} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {i === 0 ? <Code2 className={`h-8 w-8 ${step.color}`} /> : i === 1 ? <Monitor className={`h-8 w-8 ${step.color}`} /> : <Search className={`h-8 w-8 ${step.color}`} />}
                </div>
                <div className="text-xs font-bold text-muted-foreground/50 mb-2">STEP {step.num}</div>
                <div className="text-2xl font-bold text-foreground mb-3">{step.title}</div>
                <div className="text-base text-muted-foreground leading-relaxed">{step.desc}</div>
              </div>

              {i < steps.length - 1 && (
                <div className="shrink-0 px-2">
                  <ArrowRight className="h-6 w-6 text-muted-foreground/40" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="h-16" />

        {/* Hint */}
        <div className="transparent-card !py-5 !px-8 max-w-3xl w-full text-center">
          <p className="text-lg text-muted-foreground">
            Run <code className="glass px-2 py-0.5 text-sm">npm run dev</code> to start the presentation
          </p>
        </div>
      </div>
    </Slide>
  );
}
