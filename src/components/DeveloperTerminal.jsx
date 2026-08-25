import React, { useState } from 'react';
import { Terminal, Copy, Check } from 'lucide-react';

const codeTabs = [
  {
    id: 'developer',
    name: 'anurag.config.js',
    code: `// Anurag — Full Stack Developer Identity
const developer = {
  name: "Anurag",
  role: "Full Stack Developer",
  coreStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
  tools: ["REST APIs", "JWT Auth", "Tailwind CSS", "Docker"],
  architecture: "End-to-End MERN Stack Architecture",
  status: "Available for Opportunities",
  build: () => "Scalable & Modern Web Applications"
};

console.log(\`Ready to build with \${developer.name}\`);`
  },
  {
    id: 'edusphere',
    name: 'EduSphere.lms.js',
    code: `// Flagship LMS Platform Architecture
const EduSphere = {
  type: "Full Stack Learning Management System",
  portals: ["Admin", "Instructor", "Student"],
  frontend: "React.js + Tailwind CSS",
  backend: "Node.js + Express REST API",
  database: "MongoDB + Mongoose ODM",
  auth: "Stateless JWT Sessions",
  features: ["Enrollments", "Assessments", "Payments"]
};`
  }
];

export default function DeveloperTerminal() {
  const [activeTab, setActiveTab] = useState(codeTabs[0]);
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeTab.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderCodeLine = (line) => {
    if (line.startsWith('//')) {
      return <span className="text-slate-500 italic">{line}</span>;
    }

    const parts = line.split(/(".*?"|`.*?`|\bconst\b|\breturn\b|\bfunction\b|\bdeveloper\b|\bEduSphere\b|\btrue\b|\bfalse\b)/g);
    
    return parts.map((part, i) => {
      if (part === 'const' || part === 'return' || part === 'function') {
        return <span key={i} className="text-purple-400 font-semibold">{part}</span>;
      }
      if (part === 'developer' || part === 'EduSphere') {
        return <span key={i} className="text-cyan-300 font-semibold">{part}</span>;
      }
      if (part === 'true' || part === 'false') {
        return <span key={i} className="text-amber-400">{part}</span>;
      }
      if ((part.startsWith('"') && part.endsWith('"')) || (part.startsWith('`') && part.endsWith('`'))) {
        return <span key={i} className="text-emerald-300">{part}</span>;
      }
      return <span key={i} className="text-slate-200">{part}</span>;
    });
  };

  return (
    <div className="w-full max-w-lg mx-auto lg:max-w-none">
      <div className="rounded-2xl border border-white/15 bg-slate-950/90 backdrop-blur-xl overflow-hidden shadow-[0_0_40px_rgba(0,240,255,0.15)] group hover:border-cyan-500/40 transition-all duration-300">
        
        {/* Title Bar */}
        <div className="px-4 py-3 bg-slate-900/90 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>

          {/* File Tabs */}
          <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-lg border border-white/5">
            {codeTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-md text-[11px] font-mono transition-all flex items-center gap-1.5 ${
                  activeTab.id === tab.id
                    ? 'bg-slate-800 text-cyan-400 font-semibold border border-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Terminal className="w-3 h-3 text-cyan-400" />
                <span>{tab.name}</span>
              </button>
            ))}
          </div>

          {/* Copy Button */}
          <button
            onClick={handleCopyCode}
            className="p-1.5 rounded-lg bg-slate-950 border border-white/10 hover:border-cyan-400 text-slate-400 hover:text-cyan-400 transition-colors"
            title="Copy Code"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Code Content View */}
        <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-200 bg-slate-950/95 space-y-1">
          {activeTab.code.split('\n').map((line, index) => (
            <div key={index} className="table-row group/line hover:bg-slate-900/60 rounded px-1">
              <span className="table-cell select-none pr-4 text-slate-600 text-right text-[11px] font-mono w-6">
                {index + 1}
              </span>
              <span className="table-cell whitespace-pre">
                {renderCodeLine(line)}
              </span>
            </div>
          ))}
        </div>

        {/* Execution Status Footer */}
        <div className="px-4 py-2.5 bg-slate-900/80 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
          <div className="flex items-center gap-2 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>&gt;_ System status: Execution clean (0 errors)</span>
          </div>
          <span className="text-slate-500 hidden sm:inline">UTF-8 • JavaScript</span>
        </div>

      </div>
    </div>
  );
}
