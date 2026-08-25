import React from 'react';
import { Layers, Cpu, Database, Container, Brain, GraduationCap, ShieldCheck } from 'lucide-react';

const statsCards = [
  {
    title: 'Full Stack',
    label: 'End-to-End Web Apps',
    desc: 'Connecting frontend UI, server REST endpoints, and database models.',
    icon: Layers,
    color: 'text-cyan-400',
    borderColor: 'border-cyan-500/30'
  },
  {
    title: 'MERN Stack',
    label: 'Core Ecosystem',
    desc: 'MongoDB, Express.js, React.js, and Node.js specialization.',
    icon: Cpu,
    color: 'text-blue-400',
    borderColor: 'border-blue-500/30'
  },
  {
    title: 'REST APIs',
    label: 'Stateless Services',
    desc: 'Structured JSON endpoints, route controllers, and JWT auth rules.',
    icon: ShieldCheck,
    color: 'text-indigo-400',
    borderColor: 'border-indigo-500/30'
  },
  {
    title: 'Databases',
    label: 'NoSQL & Relational',
    desc: 'MongoDB collections, Mongoose schemas, and SQL relational queries.',
    icon: Database,
    color: 'text-purple-400',
    borderColor: 'border-purple-500/30'
  },
  {
    title: 'Docker',
    label: 'Container Basics',
    desc: 'Containerizing environments for consistent deployment behavior.',
    icon: Container,
    color: 'text-emerald-400',
    borderColor: 'border-emerald-500/30'
  },
  {
    title: 'Problem Solving',
    label: 'Analytical Thinking',
    desc: 'Deconstructing complex logic into modular algorithm steps.',
    icon: Brain,
    color: 'text-pink-400',
    borderColor: 'border-pink-500/30'
  },
  {
    title: 'MCA 2027',
    label: 'Academic Pursuits',
    desc: 'Master of Computer Applications student at AWH Engineering College.',
    icon: GraduationCap,
    color: 'text-amber-400',
    borderColor: 'border-amber-500/30'
  }
];

export default function DeveloperStats() {
  return (
    <section className="py-20 relative overflow-hidden bg-slate-950/60 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <span>// COMPETENCY MATRIX</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold font-display text-white tracking-tight">
            DEVELOPER <span className="text-gradient-cyan">CAPABILITIES</span>
          </h2>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className={`glass-panel rounded-2xl p-5 border ${card.borderColor} relative bg-slate-950/70 hover:border-white/30 transition-all duration-300 group`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    {card.label}
                  </span>
                  <Icon className={`w-5 h-5 ${card.color} group-hover:scale-110 transition-transform`} />
                </div>

                <h3 className="text-xl font-bold font-display text-white mb-1">
                  {card.title}
                </h3>

                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
