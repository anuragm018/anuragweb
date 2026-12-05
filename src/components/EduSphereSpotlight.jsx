import React, { useState } from 'react';
import { Layers, ShieldCheck, Users, BookOpen, CreditCard, MessageSquare, Award, ArrowRight, ExternalLink, Cpu, Database, Server, Key } from 'lucide-react';
import { GithubIcon } from './Icons';

const eduRoles = [
  {
    id: 'admin',
    title: 'Admin Portal',
    badge: 'System Governance',
    desc: 'Platform analytics, user role assignment, course approval pipelines, system configuration, and audit logs.',
    features: ['User Management & Access Controls', 'Global Course Approvals', 'Revenue Analytics & Reports', 'Platform System Audit']
  },
  {
    id: 'instructor',
    title: 'Instructor Studio',
    badge: 'Content Creation',
    desc: 'Course creation, video/doc upload, assignment grading, student enrollment monitoring, and revenue dashboards.',
    features: ['Curriculum & Quiz Builder', 'Student Progress Tracking', 'Live Q&A Management', 'Payout & Performance Metrics']
  },
  {
    id: 'student',
    title: 'Student Hub',
    badge: 'Learning Experience',
    desc: 'Course browsing, video player streaming, progress tracking, quiz submissions, and course completion certificates.',
    features: ['Interactive Learning Player', 'Enrolled Course Dashboard', 'Assessment & Quiz Modules', 'Direct Instructor Messaging']
  }
];

const eduModules = [
  { name: 'User Management', desc: 'Multi-role authentication, JWT sessions, role guard middleware.' },
  { name: 'Course Management', desc: 'Curriculum structuring, media streaming, lesson organization.' },
  { name: 'Enrollment System', desc: 'Secure enrollment triggers, user course mapping, progress state.' },
  { name: 'Assessment & Quizzes', desc: 'Interactive quizzes, automated scoring, certificate generation.' },
  { name: 'Communication', desc: 'Feedback loops, course discussions, instructor Q&A forums.' },
  { name: 'Payment Integration', desc: 'Order processing workflows, transaction logs, purchase receipts.' }
];

const eduTechStack = [
  'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Tailwind CSS', 'JWT Auth', 'REST APIs'
];

export default function EduSphereSpotlight() {
  const [selectedRole, setSelectedRole] = useState(eduRoles[2]); // Student default
  const [activeArchStep, setActiveArchStep] = useState(0);

  const archFlow = [
    { title: 'Frontend UI', tech: 'React.js + Tailwind', desc: 'Role-based dashboards, state management, and async API calls.' },
    { title: 'Server Layer', tech: 'Node.js + Express', desc: 'Asynchronous route controllers and custom business logic.' },
    { title: 'API & Auth', tech: 'REST APIs + JWT', desc: 'Stateless session validation, route guards, and payload parsing.' },
    { title: 'Database', tech: 'MongoDB + Mongoose', desc: 'Document schemas for Users, Courses, Enrollments, and Payments.' }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <span>// FLAGSHIP SYSTEM SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
            FEATURED <span className="text-gradient-cyan">PROJECT</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-light">
            EduSphere - Full Stack Learning Management System (LMS)
          </p>
        </div>

        {/* EduSphere Main Spotlight Container */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-cyan-500/30 relative overflow-hidden bg-slate-950/80 shadow-[0_0_50px_rgba(0,240,255,0.1)]">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Project Overview */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-semibold">
                  FULL STACK LMS PLATFORM
                </span>
                <h3 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight pt-1">
                  EduSphere
                </h3>
                <p className="text-sm font-mono text-purple-400">
                  Role-Based Learning & Content Operations
                </p>
              </div>

              <p className="text-slate-300 text-base font-light leading-relaxed">
                "EduSphere is a full-stack LMS platform designed around multiple user roles and real-world learning workflows."
              </p>

              {/* Roles Selector Tabs */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-mono text-slate-400">// SELECT ROLE PERSPECTIVE</div>
                <div className="grid grid-cols-3 gap-2">
                  {eduRoles.map((role) => (
                    <button
                      key={role.id}
                      onClick={() => setSelectedRole(role)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium font-display transition-all ${
                        selectedRole.id === role.id
                          ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_15px_#00f0ff]'
                          : 'bg-slate-900/60 border border-white/10 text-slate-300 hover:text-white'
                      }`}
                    >
                      {role.title.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Role Features */}
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white font-display">{selectedRole.title}</h4>
                  <span className="text-[10px] font-mono text-cyan-400">{selectedRole.badge}</span>
                </div>
                <p className="text-xs text-slate-300 font-light">{selectedRole.desc}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {selectedRole.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-[11px] text-cyan-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {eduTechStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-slate-900 border border-cyan-500/20 text-[11px] font-mono text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href="https://github.com/anuragm018"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm hover:from-cyan-300 hover:to-white transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] font-display"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View GitHub Code</span>
                </a>
              </div>

            </div>

            {/* Right Column: Browser Mockup & Interactive Architecture Diagram */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Browser Window Mockup */}
              <div className="rounded-2xl border border-white/15 bg-slate-950 overflow-hidden shadow-2xl group hover:border-cyan-500/50 transition-all duration-300">
                
                {/* Browser Titlebar */}
                <div className="px-4 py-3 bg-slate-900 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="px-3 py-1 rounded-md bg-slate-950 border border-white/10 text-[11px] font-mono text-slate-400 flex items-center gap-2">
                    <span className="text-emerald-400">https://</span>
                    <span>edusphere.anurag.dev</span>
                  </div>
                  <div className="text-[10px] font-mono text-cyan-400">LMS CORE v1.0</div>
                </div>

                {/* Browser Content Area */}
                <div className="p-6 bg-gradient-to-b from-slate-950 to-slate-900 space-y-6">
                  
                  {/* Dashboard Preview Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <div>
                      <h4 className="text-lg font-bold font-display text-white">EduSphere Dashboard</h4>
                      <p className="text-xs font-mono text-slate-400">Active Session: {selectedRole.title}</p>
                    </div>
                    <div className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                      Role: {selectedRole.id.toUpperCase()}
                    </div>
                  </div>

                  {/* Modules Cards Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {eduModules.map((mod, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-slate-900/80 border border-white/5 hover:border-cyan-500/30 transition-all"
                      >
                        <h5 className="text-xs font-bold text-white font-display mb-1">{mod.name}</h5>
                        <p className="text-[10px] text-slate-400 font-light leading-snug">{mod.desc}</p>
                      </div>
                    ))}
                  </div>

                </div>

              </div>

              {/* Interactive Architecture Flow Diagram */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-semibold">
                    <Cpu className="w-4 h-4" />
                    <span>EDUSPHERE ARCHITECTURE VISUALIZATION</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">Data Pipeline</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {archFlow.map((step, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveArchStep(idx)}
                      className={`p-3 rounded-xl text-left transition-all ${
                        activeArchStep === idx
                          ? 'bg-cyan-950/80 border border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(0,240,255,0.3)]'
                          : 'bg-slate-950 border border-white/5 text-slate-400 hover:text-white'
                      }`}
                    >
                      <div className="text-[10px] font-mono text-cyan-500">STEP 0{idx + 1}</div>
                      <div className="text-xs font-bold font-display text-white">{step.title}</div>
                      <div className="text-[10px] font-mono truncate">{step.tech}</div>
                    </button>
                  ))}
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-white/5 text-xs text-slate-300 font-light">
                  <span className="font-semibold text-cyan-400 font-mono">
                    {archFlow[activeArchStep].title} ({archFlow[activeArchStep].tech}):
                  </span>{' '}
                  {archFlow[activeArchStep].desc}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
