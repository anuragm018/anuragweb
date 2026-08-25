import React, { useState } from 'react';
import { Layers, Database, Cpu, Layout, Server, Sparkles, ChevronRight } from 'lucide-react';

const mernDetails = [
  {
    letter: 'M',
    name: 'MongoDB',
    fullName: 'MongoDB & Mongoose',
    icon: Database,
    color: 'from-emerald-500 to-teal-600',
    textColor: 'text-emerald-400',
    borderColor: 'border-emerald-500/40',
    glowColor: 'shadow-[0_0_20px_rgba(16,185,129,0.4)]',
    desc: 'NoSQL document database, Mongoose schema modeling, aggregation pipelines, and indexed search.'
  },
  {
    letter: 'E',
    name: 'Express.js',
    fullName: 'Express REST Server',
    icon: Server,
    color: 'from-slate-400 to-slate-200',
    textColor: 'text-white',
    borderColor: 'border-white/40',
    glowColor: 'shadow-[0_0_20px_rgba(255,255,255,0.3)]',
    desc: 'Fast, unopinionated Node.js framework for routing controllers, JWT auth middleware, and API endpoints.'
  },
  {
    letter: 'R',
    name: 'React.js',
    fullName: 'React Component UI',
    icon: Layout,
    color: 'from-cyan-400 to-blue-500',
    textColor: 'text-cyan-400',
    borderColor: 'border-cyan-500/40',
    glowColor: 'shadow-[0_0_20px_rgba(0,240,255,0.4)]',
    desc: 'Component-driven frontend architecture, Custom Hooks, Context API, state management, and virtual DOM.'
  },
  {
    letter: 'N',
    name: 'Node.js',
    fullName: 'Node Asynchronous Runtime',
    icon: Cpu,
    color: 'from-green-500 to-emerald-600',
    textColor: 'text-green-400',
    borderColor: 'border-green-500/40',
    glowColor: 'shadow-[0_0_20px_rgba(34,197,94,0.4)]',
    desc: 'Asynchronous event-driven I/O engine powering high-performance backend application servers.'
  }
];

export default function Mern3DExpander() {
  const [isHovered, setIsHovered] = useState(false);
  const [activeTech, setActiveTech] = useState(null);

  return (
    <div
      className="relative my-4 group perspective-[1000px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setActiveTech(null);
      }}
    >
      {/* 3D Container with Perspective Tilt */}
      <div
        className={`glass-panel rounded-3xl p-5 border transition-all duration-500 ease-out bg-slate-950/80 ${
          isHovered
            ? 'border-cyan-400/60 shadow-[0_0_40px_rgba(0,240,255,0.25)] [transform:rotateX(6deg)_rotateY(-3deg)_scale(1.02)]'
            : 'border-white/10 hover:border-cyan-500/30'
        }`}
      >
        {/* Default Header Pill when resting */}
        <div className="flex items-center justify-between gap-4 mb-3 cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-purple-600 to-emerald-500 p-[1px] shadow-[0_0_15px_rgba(0,240,255,0.3)] animate-pulse">
              <div className="w-full h-full bg-slate-950 rounded-[15px] flex items-center justify-center font-mono font-bold text-xs text-white">
                MERN
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-base font-bold font-display text-white">MERN STACK ARCHITECTURE</h4>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono">
                  3D Interactive
                </span>
              </div>
              <p className="text-xs font-mono text-slate-400">
                {isHovered ? '⚡ Hover any technology card to inspect layer details' : 'Hover over to expand stack layers'}
              </p>
            </div>
          </div>

          <div className={`p-2 rounded-xl bg-slate-900 border border-white/10 text-cyan-400 transition-transform duration-300 ${isHovered ? 'rotate-90 text-cyan-300' : ''}`}>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>

        {/* 3D Expandable Grid */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-4 gap-3 transition-all duration-500 origin-top overflow-hidden ${
            isHovered ? 'max-h-[500px] opacity-100 mt-4 pt-4 border-t border-white/10' : 'max-h-0 opacity-0'
          }`}
        >
          {mernDetails.map((tech) => {
            const Icon = tech.icon;
            const isSelected = activeTech?.name === tech.name;

            return (
              <div
                key={tech.name}
                onMouseEnter={() => setActiveTech(tech)}
                className={`p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between group/card ${
                  isSelected
                    ? `bg-slate-900 ${tech.borderColor} ${tech.glowColor} -translate-y-1.5`
                    : 'bg-slate-900/60 border-white/10 hover:border-white/30 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`w-7 h-7 rounded-lg bg-gradient-to-br ${tech.color} text-slate-950 font-bold font-mono text-xs flex items-center justify-center shadow-md`}>
                    {tech.letter}
                  </span>
                  <Icon className={`w-4 h-4 ${tech.textColor} group-hover/card:scale-110 transition-transform`} />
                </div>

                <div>
                  <h5 className="text-xs font-bold font-display text-white mb-0.5">{tech.name}</h5>
                  <p className="text-[10px] font-mono text-slate-400 truncate">{tech.fullName}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Hovered Tech Deep Detail Panel */}
        {isHovered && activeTech && (
          <div className="mt-3 p-3.5 rounded-xl bg-slate-900/90 border border-white/10 text-xs font-mono text-slate-300 animate-in fade-in slide-in-from-top-2">
            <span className={`font-bold ${activeTech.textColor}`}>{activeTech.fullName}:</span>{' '}
            <span className="font-light text-slate-300">{activeTech.desc}</span>
          </div>
        )}

      </div>
    </div>
  );
}
