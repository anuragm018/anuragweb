import React from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import { GithubIcon } from './Icons';

const projectList = [
  {
    name: 'Fitly - AI-Powered Resume Analyzer',
    subtitle: 'Resume Analysis & Job Match Platform',
    type: 'Full Stack AI App',
    status: 'Live',
    tech: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'Groq API', 'JWT Auth', 'Tailwind CSS'],
    desc: 'AI-powered resume analysis platform that helps job seekers evaluate resumes against job descriptions. It parses uploaded resumes, compares role requirements, and generates AI-assisted match insights and improvement suggestions.',
    github: 'https://github.com/anuragm018/fitly',
    live: 'https://fitly-lyart.vercel.app',
    featured: true
  },
  {
    name: 'EduSphere LMS',
    subtitle: 'Full Stack Learning Management System',
    type: 'Full Stack Web App',
    status: 'Active Development',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT Auth'],
    desc: 'Multi-role LMS with admin, instructor, and student workflows for course management, enrollments, assessments, and learning progress tracking.',
    github: 'https://github.com/anuragm018',
    featured: false
  },
  {
    name: 'Interactive 3D Portfolio Platform',
    subtitle: 'Developer Identity Showcase',
    type: 'Frontend & 3D Web',
    status: 'Live',
    tech: ['React.js', 'Three.js', 'R3F', 'Tailwind CSS', 'Vite'],
    desc: 'Personal portfolio built with React and Three.js to showcase projects, skills, and GitHub activity through an interactive, responsive interface.',
    github: 'https://github.com/anuragm018',
    featured: false
  }
];

export default function OtherProjects() {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <span>// PROJECT GALLERY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
            PROJECT <span className="text-gradient-cyan">PORTFOLIO</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-light">
            Selected projects that show my full-stack development work, including AI-powered application features.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-3xl p-6 border border-white/10 relative flex flex-col justify-between group hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] transition-all duration-300 bg-slate-950/70"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-semibold">
                    {project.type}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400">
                    {project.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-display text-white group-hover:text-cyan-300 transition-colors mb-1">
                  {project.name}
                </h3>
                
                <p className="text-xs font-mono text-purple-400 mb-4">
                  {project.subtitle}
                </p>

                <p className="text-slate-300 text-sm font-light leading-relaxed mb-6">
                  {project.desc}
                </p>
              </div>

              <div>
                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-slate-900 border border-white/5 text-[10px] font-mono text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Footer Links */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300 hover:text-white hover:border-cyan-400 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-xs font-mono text-slate-300 hover:text-white hover:border-cyan-500/30 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub Repository</span>
                  </a>
                </div>
              </div>
            </div>
          ))}

          {/* More Coming Soon Card */}
          <div className="glass-panel rounded-3xl p-6 border border-dashed border-white/20 relative flex flex-col items-center justify-center text-center bg-slate-950/40 group hover:border-cyan-500/40 transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <h3 className="text-xl font-bold font-display text-white mb-2">
              More Projects Coming Soon
            </h3>
            <p className="text-xs font-mono text-slate-400 max-w-xs leading-relaxed">
              Currently engineering new full-stack features, database optimizations, and containerized API tools.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
