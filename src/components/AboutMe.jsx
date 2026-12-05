import React, { useState } from 'react';
import { Layers, Cpu, Database, Server, Container, Rocket, ChevronRight, CheckCircle2 } from 'lucide-react';

const pipelineSteps = [
  {
    id: 'frontend',
    title: 'Frontend',
    tech: 'React.js / JavaScript',
    icon: Layers,
    color: 'from-cyan-500 to-blue-500',
    borderColor: 'border-cyan-500/50',
    glowColor: 'shadow-[0_0_20px_rgba(0,240,255,0.3)]',
    description: 'Crafting dynamic, responsive visual interfaces with modern state management, smooth micro-interactions, and component-driven design.'
  },
  {
    id: 'backend',
    title: 'Backend',
    tech: 'Node.js / Express.js',
    icon: Cpu,
    color: 'from-blue-500 to-indigo-500',
    borderColor: 'border-blue-500/50',
    glowColor: 'shadow-[0_0_20px_rgba(59,130,246,0.3)]',
    description: 'Building robust, high-performance server logic, asynchronous middleware, custom business rules, and secure auth layers.'
  },
  {
    id: 'api',
    title: 'REST APIs',
    tech: 'JSON / HTTP / JWT',
    icon: Server,
    color: 'from-indigo-500 to-purple-500',
    borderColor: 'border-indigo-500/50',
    glowColor: 'shadow-[0_0_20px_rgba(99,102,241,0.3)]',
    description: 'Designing clean, standardized RESTful endpoints, payload structures, route controllers, and error handling mechanisms.'
  },
  {
    id: 'database',
    title: 'Databases',
    tech: 'MongoDB / MySQL / PostgreSQL',
    icon: Database,
    color: 'from-purple-500 to-pink-500',
    borderColor: 'border-purple-500/50',
    glowColor: 'shadow-[0_0_20px_rgba(168,85,247,0.3)]',
    description: 'Modeling relational and document schemas, Mongoose ODM schemas, query optimization, indexing, and data integrity.'
  },
  {
    id: 'devops',
    title: 'DevOps',
    tech: 'Docker Containers',
    icon: Container,
    color: 'from-pink-500 to-emerald-500',
    borderColor: 'border-emerald-500/50',
    glowColor: 'shadow-[0_0_20px_rgba(16,185,129,0.3)]',
    description: 'Containerizing full-stack environments with Dockerfiles and docker-compose for predictable, reproducible builds across machines.'
  },
  {
    id: 'deployment',
    title: 'Deployment',
    tech: 'Vercel / Render / Cloud',
    icon: Rocket,
    color: 'from-emerald-500 to-cyan-400',
    borderColor: 'border-cyan-400/50',
    glowColor: 'shadow-[0_0_20px_rgba(0,240,255,0.3)]',
    description: 'Deploying web apps, setting up environment variables, continuous updates, CORS handling, and production readiness.'
  }
];

export default function AboutMe() {
  const [activeStep, setActiveStep] = useState(pipelineSteps[0]);

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <span>// ARCHITECTURE & PURPOSE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
            ABOUT <span className="text-gradient-cyan">ME</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            An MCA student and <span className="text-gradient-cyan font-semibold">Full Stack Developer</span> focused on building practical, scalable web products with clean UI, reliable APIs, and thoughtful AI integration.
          </p>
        </div>

        {/* Full-Stack Architecture Pipeline Interactive Showcase */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 relative overflow-hidden bg-slate-950/60">
          
          <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
              <h3 className="text-lg font-mono font-semibold text-white tracking-wide">
                END-TO-END DEVELOPMENT PIPELINE
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-400 hidden sm:inline-block">
              Interactive • Click any stage to inspect
            </span>
          </div>

          {/* Interactive Pipeline Steps Grid / Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 mb-10">
            {pipelineSteps.map((step, idx) => {
              const Icon = step.icon;
              const isSelected = activeStep.id === step.id;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step)}
                  className={`relative p-4 rounded-2xl text-left transition-all duration-300 flex flex-col justify-between group ${
                    isSelected
                      ? `bg-slate-900 border-2 ${step.borderColor} ${step.glowColor} -translate-y-1`
                      : 'bg-slate-900/40 border border-white/5 hover:border-white/20 hover:bg-slate-900/80'
                  }`}
                >
                  {/* Pipeline Arrow connection for desktop */}
                  {idx < pipelineSteps.length - 1 && (
                    <div className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 text-slate-600 group-hover:text-cyan-400 transition-colors">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.color} p-[1px]`}>
                      <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">0{idx + 1}</span>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white font-display mb-0.5">{step.title}</h4>
                    <p className="text-[11px] font-mono text-cyan-400/90">{step.tech}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Details Panel */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                <h4 className="text-lg font-bold text-white font-display">
                  {activeStep.title} Stage Details — <span className="text-cyan-400 font-mono text-sm">{activeStep.tech}</span>
                </h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed font-light">
                {activeStep.description}
              </p>
            </div>

            <div className="px-4 py-2 rounded-xl bg-slate-950 border border-cyan-500/30 text-xs font-mono text-cyan-300 flex items-center gap-2 whitespace-nowrap">
              <span>Status:</span>
              <span className="text-emerald-400 font-semibold">Active Workflow</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
