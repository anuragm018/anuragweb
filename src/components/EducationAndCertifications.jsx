import React from 'react';
import { GraduationCap, Award, CheckCircle2, Calendar, MapPin, Sparkles } from 'lucide-react';

const eduList = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'AWH Engineering College',
    university: 'APJ Abdul Kalam Technological University (KTU)',
    timeline: '2025 — 2027',
    status: 'In Progress',
    desc: 'Advanced study of software engineering, database management systems, web technology, object-oriented concepts, and enterprise software application design.'
  },
  {
    degree: 'Bachelor of Science in Physics (BSc Physics)',
    institution: 'TMGC Tirur',
    university: 'University of Calicut',
    timeline: 'Completed 2025',
    status: 'Graduated',
    desc: 'Mathematical methods, computational physics, logical problem solving, and analytical reasoning principles.'
  }
];

export default function EducationAndCertifications() {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Education */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
                <span>// ACADEMIC BACKGROUND</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
                EDUCATION
              </h2>
            </div>

            <div className="relative pl-6 space-y-8 before:absolute before:left-2 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-cyan-500 before:to-purple-600 before:opacity-40">
              {eduList.map((edu, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-cyan-400 group-hover:scale-125 transition-transform shadow-[0_0_10px_#00f0ff]" />

                  <div className="glass-panel glass-panel-hover rounded-2xl p-6 border border-white/10 relative bg-slate-950/70">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-semibold">
                        {edu.timeline}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400">
                        {edu.status}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold font-display text-white mb-1">
                      {edu.degree}
                    </h3>

                    <p className="text-xs font-mono text-cyan-400 mb-1">
                      {edu.institution}
                    </p>

                    <p className="text-xs font-mono text-slate-400 mb-3">
                      {edu.university}
                    </p>

                    <p className="text-slate-300 text-sm font-light leading-relaxed">
                      {edu.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Certification */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono">
                <span>// VERIFIED CREDENTIAL</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
                CERTIFICATIONS
              </h2>
            </div>

            {/* Premium NPTEL Certificate Glass Card */}
            <div className="glass-panel rounded-3xl p-8 border border-purple-500/40 relative overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950 shadow-[0_0_35px_rgba(139,92,246,0.2)] group hover:border-cyan-400 transition-all duration-300">
              
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Award className="w-32 h-32 text-purple-400" />
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-300 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest">
                    NPTEL ONLINE CERTIFICATION
                  </span>
                  <h3 className="text-xl font-bold font-display text-white">
                    Cloud Computing
                  </h3>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <p className="text-slate-300 text-sm font-light leading-relaxed">
                  Successfully completed the official NPTEL course on Cloud Computing, covering cloud infrastructure concepts, virtualization, and distributed systems.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-white/5">
                    <span className="text-[10px] font-mono text-slate-400">CERTIFICATION YEAR</span>
                    <p className="text-base font-bold font-display text-white">2025</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-purple-500/30">
                    <span className="text-[10px] font-mono text-purple-400">SCORE ACHIEVED</span>
                    <p className="text-base font-bold font-display text-cyan-300">53% Verified</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 text-xs font-mono text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Officially Verified NPTEL Credential</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
