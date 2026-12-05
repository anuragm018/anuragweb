import React, { useState } from 'react';
import { Code, Database, Server, Wrench, Terminal, Bot } from 'lucide-react';

const techCategories = [
  {
    category: 'Programming Languages',
    icon: Terminal,
    color: 'from-cyan-400 to-purple-500',
    skills: [
      { name: 'JavaScript (ES6+)', level: 'Comfortable', desc: 'Async/await, modules, array methods, DOM, and app logic.' },
      { name: 'Python', level: 'Learning', desc: 'Scripting fundamentals, data structures, and problem solving.' },
      { name: 'SQL', level: 'Learning', desc: 'Relational queries, joins, and schema-aware data access.' },
    ]
  },
  {
    category: 'Frontend Development',
    icon: Code,
    color: 'from-cyan-500 to-blue-500',
    skills: [
      { name: 'React.js', level: 'Building', desc: 'Component architecture, hooks, state, routing, and reusable UI.' },
      { name: 'HTML5', level: 'Comfortable', desc: 'Semantic markup, accessible forms, and structured layouts.' },
      { name: 'CSS3', level: 'Comfortable', desc: 'Responsive layouts, Flexbox/Grid, and UI styling.' },
      { name: 'Tailwind CSS', level: 'Building', desc: 'Utility-first styling, responsive design, and consistent UI systems.' },
      { name: 'Vite', level: 'Building', desc: 'Fast React project setup, dev workflow, and production builds.' },
    ]
  },
  {
    category: 'Backend Development',
    icon: Server,
    color: 'from-blue-500 to-indigo-500',
    skills: [
      { name: 'Node.js', level: 'Building', desc: 'Server-side JavaScript runtime and backend service logic.' },
      { name: 'Express.js', level: 'Building', desc: 'REST APIs, routing, middleware, validation, and error handling.' },
      { name: 'REST API Development', level: 'Building', desc: 'Resource-based endpoints, HTTP methods, and JSON responses.' },
      { name: 'JWT Authentication', level: 'Building', desc: 'Access/refresh token flows, protected routes, and auth middleware.' },
    ]
  },
  {
    category: 'Database Management',
    icon: Database,
    color: 'from-purple-500 to-indigo-500',
    skills: [
      { name: 'MongoDB', level: 'Building', desc: 'Document data modeling and CRUD operations for MERN apps.' },
      { name: 'Mongoose', level: 'Building', desc: 'Schemas, validation, and model-based MongoDB access.' },
      { name: 'PostgreSQL', level: 'Building', desc: 'Relational database usage for production-ready app data.' },
      { name: 'Prisma ORM', level: 'Building', desc: 'Schema modeling, migrations, and type-safe database queries.' },
    ]
  },
  {
    category: 'AI Integration',
    icon: Bot,
    color: 'from-pink-500 to-rose-500',
    skills: [
      { name: 'Groq API', level: 'Building', desc: 'Integrated LLM-based resume analysis with structured outputs.' },
      { name: 'LLM Integration', level: 'Building', desc: 'Connecting app workflows to AI services and handling responses.' },
      { name: 'Prompt Engineering', level: 'Building', desc: 'Designing prompts with structured context for reliable AI results.' },
    ]
  },
  {
    category: 'Tools & Deployment',
    icon: Wrench,
    color: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'Git & GitHub', level: 'Comfortable', desc: 'Version control, repositories, and project collaboration workflow.' },
      { name: 'VS Code', level: 'Comfortable', desc: 'Daily development, debugging, and project organization.' },
      { name: 'Postman', level: 'Building', desc: 'API testing, request validation, and auth/debug workflows.' },
      { name: 'Vercel', level: 'Building', desc: 'Frontend deployment and environment configuration.' },
      { name: 'Render', level: 'Building', desc: 'Backend deployment, health checks, and production configuration.' },
      { name: 'Neon', level: 'Building', desc: 'Managed PostgreSQL hosting for cloud-backed applications.' },
    ]
  }
];

export default function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCategories = selectedCategory === 'All'
    ? techCategories
    : techCategories.filter((c) => c.category === selectedCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <span>// TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
            TECH <span className="text-gradient-cyan">STACK</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-light">
            Technologies I have used across my projects, organized by how I apply them in real development work.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
              selectedCategory === 'All'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_15px_#00f0ff]'
                : 'glass-panel text-slate-300 hover:text-white hover:border-cyan-500/30'
            }`}
          >
            All Categories
          </button>
          {techCategories.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setSelectedCategory(cat.category)}
              className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
                selectedCategory === cat.category
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_15px_#00f0ff]'
                  : 'glass-panel text-slate-300 hover:text-white hover:border-cyan-500/30'
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((group) => {
            const GroupIcon = group.icon;
            return (
              <div
                key={group.category}
                className="glass-panel rounded-3xl p-6 border border-white/10 relative flex flex-col justify-between hover:border-cyan-500/30 transition-all duration-300 bg-slate-950/60"
              >
                <div>
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${group.color} p-[1px]`}>
                      <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                        <GroupIcon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold font-display text-white">
                      {group.category}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {group.skills.map((skill) => {
                      const levelColor =
                        skill.level === 'Comfortable'
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                          : skill.level === 'Building'
                          ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
                          : 'bg-purple-500/10 border-purple-500/30 text-purple-400';

                      return (
                        <div
                          key={skill.name}
                          className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 hover:border-white/20 hover:bg-slate-900 transition-all group/card"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-sm font-semibold text-white group-hover/card:text-cyan-300 transition-colors">
                              {skill.name}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-medium border ${levelColor}`}
                            >
                              {skill.level}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 font-light leading-snug">
                            {skill.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
