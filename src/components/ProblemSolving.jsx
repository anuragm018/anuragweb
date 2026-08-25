import React from 'react';
import { Search, Compass, Hammer, Sparkles, Brain } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Understand',
    icon: Search,
    color: 'border-cyan-500/40 text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    desc: 'Analyze problem specifications, identify user requirements, specify data structures, and anticipate edge cases.'
  },
  {
    number: '02',
    title: 'Design',
    icon: Compass,
    color: 'border-blue-500/40 text-blue-400',
    bgColor: 'bg-blue-500/10',
    desc: 'Architect data models, map database schemas (Relational/NoSQL), outline REST API routes, and plan UI hierarchy.'
  },
  {
    number: '03',
    title: 'Build',
    icon: Hammer,
    color: 'border-purple-500/40 text-purple-400',
    bgColor: 'bg-purple-500/10',
    desc: 'Implement clean, modular code with React components, Node/Express controllers, async error handlers, and JWT auth.'
  },
  {
    number: '04',
    title: 'Improve',
    icon: Sparkles,
    color: 'border-emerald-500/40 text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    desc: 'Refactor code, optimize database queries, perform UI responsiveness testing, and containerize with Docker.'
  }
];

export default function ProblemSolving() {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-950/70 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <span>// METHODOLOGY & LOGIC</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
            HOW I <span className="text-gradient-purple">THINK</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            "I enjoy breaking complex problems into smaller systems and turning them into practical solutions."
          </p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="glass-panel glass-panel-hover rounded-3xl p-6 border border-white/10 relative flex flex-col justify-between bg-slate-950/80 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-extrabold font-mono text-slate-600 group-hover:text-cyan-400 transition-colors">
                      {step.number}
                    </span>
                    <div className={`w-10 h-10 rounded-xl ${step.bgColor} border ${step.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold font-display text-white mb-2">
                    {step.title}
                  </h3>

                  <p className="text-slate-300 text-xs font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/5 mt-4 flex items-center gap-2 text-[10px] font-mono text-slate-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>Phase {step.number} Protocol</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
