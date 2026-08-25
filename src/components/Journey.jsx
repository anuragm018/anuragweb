import React from 'react';
import { Calendar, GraduationCap, Code2, Cpu, Rocket, Sparkles, BookOpen } from 'lucide-react';

const timelineData = [
  {
    year: '2025',
    title: 'Completed BSc Physics',
    institution: 'TMGC Tirur • University of Calicut',
    type: 'Education Foundation',
    icon: GraduationCap,
    color: 'from-blue-500 to-indigo-600',
    description: 'Graduated with a Bachelor of Science in Physics, cultivating analytical reasoning, quantitative problem solving, and a solid scientific foundation.'
  },
  {
    year: '2025',
    title: 'Started MCA & Deep Tech Journey',
    institution: 'AWH Engineering College • KTU',
    type: 'Academic Milestone',
    icon: BookOpen,
    color: 'from-purple-500 to-cyan-500',
    description: 'Enrolled in the Master of Computer Applications (MCA) program (2025–2027) to formalize computer science fundamentals, data structures, and software engineering principles.'
  },
  {
    year: 'Foundation Phase',
    title: 'Core Software & Web Stack Skills',
    institution: 'Autodidact & Practical Building',
    type: 'Skill Development',
    icon: Code2,
    color: 'from-cyan-500 to-emerald-500',
    description: 'Intensive immersion into HTML5, CSS3, JavaScript (ES6+), React.js, Node.js, Express.js, MongoDB, SQL, REST APIs, Git, and GitHub version control.'
  },
  {
    year: 'Building Phase',
    title: 'Full-Stack Architecture Integration',
    institution: 'Hands-on Projects',
    type: 'Engineering Focus',
    icon: Cpu,
    color: 'from-indigo-500 to-purple-600',
    description: 'Transitioned from standalone scripts to full-stack application development, understanding asynchronous client-server communication, database schemas, and state management.'
  },
  {
    year: 'EduSphere',
    title: 'Full-Stack LMS Flagship Project',
    institution: 'Major Project Milestone',
    type: 'Featured Product',
    icon: Rocket,
    color: 'from-purple-600 to-pink-500',
    description: 'Conceived and engineered EduSphere — a multi-role Learning Management System with Admin, Instructor, and Student portals, content streaming, and payment workflows.'
  },
  {
    year: 'Current & Future',
    title: 'Continuous Mastery & System Expansion',
    institution: 'Ongoing Growth',
    type: 'Active Horizon',
    icon: Sparkles,
    color: 'from-emerald-400 to-cyan-400',
    description: 'Extending skills into Backend Architecture, Database optimization, Docker containerization, REST API design, Cloud Deployment, and algorithmic Problem Solving.'
  }
];

export default function Journey() {
  return (
    <section id="journey" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <span>// EVOLUTION & MILESTONES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
            MY <span className="text-gradient-purple">JOURNEY</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-light">
            From physics problem-solving to building production-ready full-stack software applications.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500 via-purple-500 to-emerald-400 opacity-30 -translate-x-1/2" />

          <div className="space-y-12">
            {timelineData.map((item, idx) => {
              const Icon = item.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  } group`}
                >
                  {/* Timeline Node Badge */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-20 w-10 h-10 rounded-full bg-slate-950 border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_15px_#00f0ff] group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5 text-cyan-400" />
                  </div>

                  {/* Content Card */}
                  <div className="w-full sm:w-[calc(50%-2.5rem)] pl-12 sm:pl-0 sm:pr-0">
                    <div className="glass-panel glass-panel-hover rounded-2xl p-6 border border-white/10 relative bg-slate-950/70">
                      
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-semibold">
                          {item.year}
                        </span>
                        <span className="text-[11px] font-mono text-purple-400 uppercase tracking-wider">
                          {item.type}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold font-display text-white mb-1">
                        {item.title}
                      </h3>

                      <p className="text-xs font-mono text-slate-400 mb-3 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        {item.institution}
                      </p>

                      <p className="text-slate-300 text-sm font-light leading-relaxed">
                        {item.description}
                      </p>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
