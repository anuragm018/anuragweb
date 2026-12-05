import React from 'react';
import { Sparkles, Compass, Cpu, Server, Container, Cloud, Database, Bot, Zap, Network } from 'lucide-react';

const exploringTopics = [
  { title: 'Advanced Full Stack Development', icon: Cpu, desc: 'Building deeper MERN workflows with cleaner architecture and better UX.' },
  { title: 'Backend Architecture', icon: Server, desc: 'API design, middleware patterns, validation, and maintainable services.' },
  { title: 'System Design Basics', icon: Network, desc: 'Learning practical scalability, caching, and reliability fundamentals.' },
  { title: 'Docker & Containerization', icon: Container, desc: 'Containerizing apps for consistent local and deployment environments.' },
  { title: 'Cloud Deployment', icon: Cloud, desc: 'Improving deployment workflows, environment config, and production readiness.' },
  { title: 'Database Design & Indexing', icon: Database, desc: 'Schema design, query performance, and relational/document tradeoffs.' },
  { title: 'AI Integration in Web Apps', icon: Bot, desc: 'Using LLM APIs for practical product features like resume analysis.' },
  { title: 'Performance Optimization', icon: Zap, desc: 'Improving frontend responsiveness, load time, and API efficiency.' },
];

export default function CurrentlyExploring() {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Compass className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
            <span>KNOWLEDGE EXPANSION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
            CURRENTLY <span className="text-gradient-cyan">EXPLORING</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-light">
            Technologies and concepts I am actively researching and building with.
          </p>
        </div>

        {/* Floating Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {exploringTopics.map((topic, idx) => {
            const Icon = topic.icon;
            return (
              <div
                key={idx}
                className="glass-panel glass-panel-hover rounded-2xl p-5 border border-white/10 relative flex flex-col justify-between bg-slate-950/60 group"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-3 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold font-display text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    {topic.desc}
                  </p>
                </div>

                <div className="pt-4 mt-2 flex items-center gap-1.5 text-[10px] font-mono text-cyan-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span>Active Learning Phase</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Motto Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/60 via-purple-950/40 to-slate-950 border border-cyan-500/30 text-center max-w-2xl mx-auto shadow-[0_0_30px_rgba(0,240,255,0.1)]">
          <div className="flex items-center justify-center gap-2 text-cyan-300 font-mono text-sm font-semibold">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>"Always learning. Always building."</span>
          </div>
        </div>

      </div>
    </section>
  );
}
