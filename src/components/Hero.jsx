import React from 'react';
import { ArrowDown, Code2, Sparkles, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import DeveloperTerminal from './DeveloperTerminal';
import Mern3D from './Mern3D';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 lg:pt-36 flex items-center justify-center overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Small Label Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium tracking-wider shadow-[0_0_15px_rgba(0,240,255,0.2)]">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
              HELLO, I'M
            </div>

            {/* Main Heading & Professional Title */}
            <div className="space-y-2">
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight font-display text-white">
                ANURAG<span className="text-cyan-400">.</span>
              </h1>
              
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-2xl sm:text-4xl font-bold text-gradient-cyan tracking-wide font-display">
                  FULL STACK DEVELOPER
                </span>
              </div>
              <p className="text-sm sm:text-base font-mono text-slate-400">
                MERN Stack Developer | AI Integration Enthusiast
              </p>
            </div>

            {/* Short Introduction */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
              "MCA student and full-stack developer building modern, user-focused web applications across frontend, backend, databases, APIs, and deployment."
            </p>

            {/* Interactive 3D MERN Stack Core Visualization */}
            <div className="max-w-2xl">
              <Mern3D />
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-white transition-all duration-300 shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.7)] font-display"
              >
                <span>View My Work</span>
                <Code2 className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm text-slate-200 glass-panel glass-panel-hover border-white/10 hover:border-cyan-500/40 transition-all font-display"
              >
                <span>Let's Connect</span>
                <Send className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Social quick links */}
            <div className="flex items-center gap-4 pt-2 text-slate-400">
              <a
                href="https://github.com/anuragm018"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 transition-colors flex items-center gap-1 text-xs font-mono"
              >
                <GithubIcon className="w-4 h-4" />
                <span>github.com/anuragm018</span>
              </a>
              <span className="text-slate-600">•</span>
              <a
                href="https://www.linkedin.com/in/anuragmethilthodi"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 transition-colors flex items-center gap-1 text-xs font-mono"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>

          </div>

          {/* Right Column: Developer Terminal Code Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            <DeveloperTerminal />
          </div>

        </div>

        {/* Down Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors">
          <a href="#about" aria-label="Scroll to about section" className="flex flex-col items-center gap-1 text-xs font-mono">
            <span>EXPLORE</span>
            <ArrowDown className="w-4 h-4 animate-bounce text-cyan-400" />
          </a>
        </div>
      </div>
    </section>
  );
}
