import React from 'react';
import { Terminal, Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="py-12 relative overflow-hidden bg-slate-950 border-t border-white/10 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Identity */}
        <div className="space-y-2 text-center md:text-left">
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-white font-display text-base font-bold tracking-wider"
          >
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span>ANURAG<span className="text-cyan-400">.</span></span>
          </a>
          <p className="text-slate-400 font-mono">Full Stack Developer | MERN Stack | AI Integration Enthusiast</p>
          <p className="text-slate-500 font-light italic">"Built with curiosity, code and continuous learning."</p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/anuragm018"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors flex items-center gap-1 font-mono"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/anuragmethilthodi"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors flex items-center gap-1 font-mono"
          >
            <LinkedinIcon className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href="mailto:anuragmethilthodi@gmail.com"
            className="hover:text-cyan-400 transition-colors flex items-center gap-1 font-mono"
          >
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </a>
        </div>

        {/* Back to top & copyright */}
        <div className="flex flex-col md:flex-row items-center gap-4 text-slate-500 font-mono">
          <span>© 2026 Anurag. All rights reserved.</span>
          <a
            href="#home"
            className="p-2 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-400 text-cyan-400 transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>

      </div>
    </footer>
  );
}
