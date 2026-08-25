import React, { useState } from 'react';
import { User, Layout, ArrowRightLeft, Server, Database, ShieldCheck, Container, Cloud, Sparkles } from 'lucide-react';

const architectureLayers = [
  {
    id: 'user',
    name: 'USER',
    subtitle: 'Browser Client',
    icon: User,
    color: 'from-cyan-400 to-blue-500',
    dataPacket: 'HTTP Request: GET /api/v1/courses',
    explanation: 'User triggers an action on the modern responsive web client interface.'
  },
  {
    id: 'react',
    name: 'REACT',
    subtitle: 'Frontend UI',
    icon: Layout,
    color: 'from-blue-500 to-indigo-500',
    dataPacket: 'State: { isAuth: true, page: 1 }',
    explanation: 'React components process user interactions, manage component state, and trigger async Axios/Fetch API calls.'
  },
  {
    id: 'api',
    name: 'REST API',
    subtitle: 'HTTP Transport',
    icon: ArrowRightLeft,
    color: 'from-indigo-500 to-purple-500',
    dataPacket: 'Header: Bearer eyJhbGciOi...',
    explanation: 'Standard JSON HTTP requests travel over secure SSL/TLS with JWT authorization headers.'
  },
  {
    id: 'backend',
    name: 'NODE + EXPRESS',
    subtitle: 'App Server',
    icon: Server,
    color: 'from-purple-500 to-pink-500',
    dataPacket: 'Controller: courseController.js',
    explanation: 'Express routes execute custom middleware validations, parse JWT claims, and route requests to business controllers.'
  },
  {
    id: 'database',
    name: 'DATABASE',
    subtitle: 'MongoDB / SQL',
    icon: Database,
    color: 'from-pink-500 to-rose-500',
    dataPacket: 'Query: db.courses.find({ active: true })',
    explanation: 'Mongoose ODM queries database collections with indexed search parameters and schema validations.'
  },
  {
    id: 'auth',
    name: 'AUTH LAYER',
    subtitle: 'JWT / Context',
    icon: ShieldCheck,
    color: 'from-emerald-400 to-teal-500',
    dataPacket: 'Token Verification: Validated',
    explanation: 'Verifies user session identity, role permissions (Admin vs Student), and encrypts sensitive operations.'
  },
  {
    id: 'docker',
    name: 'DOCKER',
    subtitle: 'Containerization',
    icon: Container,
    color: 'from-teal-500 to-cyan-400',
    dataPacket: 'Container: LMS_Backend:v1',
    explanation: 'Encapsulates dependencies into container images for consistent environment deployment across development and production.'
  },
  {
    id: 'deployment',
    name: 'DEPLOYMENT',
    subtitle: 'Cloud Host',
    icon: Cloud,
    color: 'from-cyan-400 to-blue-600',
    dataPacket: 'Status 200 OK Response Sent',
    explanation: 'Hosted on production cloud infrastructure with continuous deployment pipelines and environment security.'
  }
];

export default function SkillPhilosophy() {
  const [activeLayer, setActiveLayer] = useState(architectureLayers[0]);

  return (
    <section className="py-20 relative overflow-hidden bg-slate-950/60 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>FULL-STACK INTEGRATION PHILOSOPHY</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold font-display text-white tracking-tight leading-tight">
            "I don't just learn technologies. <br className="hidden sm:inline" />
            <span className="text-gradient-purple">I learn how they work together.</span>"
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Interactive visualization showing real-time data movement across the modern full-stack web application ecosystem.
          </p>
        </div>

        {/* Interactive Architecture Flow Diagram */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 relative">
          
          {/* Layer Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-8">
            {architectureLayers.map((layer) => {
              const Icon = layer.icon;
              const isSelected = activeLayer.id === layer.id;

              return (
                <button
                  key={layer.id}
                  onClick={() => setActiveLayer(layer)}
                  className={`p-3 rounded-2xl text-center flex flex-col items-center gap-2 transition-all duration-300 ${
                    isSelected
                      ? 'bg-slate-900 border-2 border-cyan-400 shadow-[0_0_15px_#00f0ff] -translate-y-1'
                      : 'bg-slate-900/40 border border-white/5 hover:border-white/20 hover:bg-slate-900'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${layer.color} p-[1px]`}>
                    <div className="w-full h-full bg-slate-950 rounded-[7px] flex items-center justify-center">
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <span className="text-xs font-bold font-display text-white">{layer.name}</span>
                  <span className="text-[10px] font-mono text-slate-400 truncate w-full">{layer.subtitle}</span>
                </button>
              );
            })}
          </div>

          {/* Active Data Flow Inspector Box */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                LAYER INSPECTOR: {activeLayer.name} ({activeLayer.subtitle})
              </div>
              <p className="text-slate-200 text-sm font-light leading-relaxed">
                {activeLayer.explanation}
              </p>
            </div>

            <div className="w-full md:w-auto p-4 rounded-xl bg-slate-950 border border-white/10 font-mono text-xs text-purple-300">
              <div className="text-[10px] text-slate-500 mb-1">// TRANSMITTED DATA PACKET</div>
              <code className="text-cyan-300 font-semibold">{activeLayer.dataPacket}</code>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
