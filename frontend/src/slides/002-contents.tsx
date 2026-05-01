import { Slide } from '@/components/deck/Slide';
import { ChevronRight } from 'lucide-react';

export default function SlideContents() {
  const contents = [
    { num: '01', title: 'Live Demo', desc: 'Interactive product demonstration walkthrough' },
    { num: '02', title: 'How to Install', desc: 'Quick setup guide — get started in minutes' },
    { num: '03', title: 'Limitations', desc: 'Known constraints and current boundaries' },
    { num: '04', title: 'Engineering', desc: 'Architecture and engineering best practices' },
  ];

  return (
    <Slide variant="minimal">
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center py-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
        {/* Title */}
        <div className="flex flex-col items-center text-center">
          <h2 className="text-7xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent drop-shadow-sm">
            Overview
          </h2>
          <div className="h-8" />
          <p className="text-2xl text-muted-foreground">CONTENTS</p>
          <div className="h-6" />
          <div className="h-1.5 w-24 bg-gradient-to-r from-primary to-chart-2 rounded-full opacity-80" />
        </div>

        <div className="h-12" />

        {/* Contents List */}
        <div className="w-full flex flex-col gap-6">
          {contents.map((item) => (
            <div key={item.num} className="flex items-center gap-6 py-3 hover:bg-primary/5 transition-colors px-5 rounded-lg group">
              {/* Number */}
              <div className="text-5xl font-extrabold text-muted-foreground/20 group-hover:text-primary transition-colors w-20 text-center">
                {item.num}
              </div>

              {/* Arrow */}
              <ChevronRight className="h-7 w-7 text-muted-foreground/30 group-hover:text-chart-2 transition-colors shrink-0" />

              {/* Title & Description */}
              <div className="flex-1">
                <div className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </div>
                <div className="text-lg text-muted-foreground mt-1">{item.desc}</div>
              </div>

              {/* Dot indicator */}
              <div className="w-3 h-3 rounded-full bg-muted-foreground/20 group-hover:bg-chart-2 transition-colors shrink-0" />
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="!mt-10 text-center">
          <p className="text-base text-muted-foreground/60">
            4 sections · From demo to engineering practice
          </p>
        </div>
      </div>
    </Slide>
  );
}
