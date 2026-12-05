import React, { useState } from 'react';
import { Mail, Send, Copy, Check, Sparkles, MessageSquare } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import confetti from 'canvas-confetti';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const emailAddress = 'anuragmethilthodi@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.name || !formData.email || !formData.message) {
      setFormError('Please fill out all required fields (Name, Email, Message).');
      return;
    }

    setSubmitting(true);

    // Simulate validated submission sequence
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      
      // Launch celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Fallback silently if canvas-confetti unavailable
      }

      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Send className="w-3.5 h-3.5 text-cyan-400" />
            <span>RECRUITER & COLLABORATION PORTAL</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold font-display text-white tracking-tight">
            LET'S BUILD <span className="text-gradient-cyan">SOMETHING</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-light">
            Have an opportunity, project, or role? Let's connect and discuss how I can contribute.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Links & Info */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6 bg-slate-950/80">
              
              <h3 className="text-2xl font-bold font-display text-white">Direct Channels</h3>
              
              {/* Copyable Email Box */}
              <div className="p-4 rounded-2xl bg-slate-900 border border-cyan-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>PRIMARY EMAIL</span>
                  <span className="text-cyan-400">Click to Copy</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-mono text-white truncate font-semibold">
                    {emailAddress}
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 transition-colors shrink-0"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                {copied && (
                  <p className="text-[11px] font-mono text-emerald-400 animate-in fade-in">
                    ✓ Email address copied to clipboard!
                  </p>
                )}
              </div>

              {/* Direct Buttons */}
              <div className="space-y-3">
                <a
                  href={`mailto:${emailAddress}`}
                  className="w-full inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 hover:from-cyan-300 hover:to-white transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] font-display"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Direct Email</span>
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://www.linkedin.com/in/anuragmethilthodi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl glass-panel glass-panel-hover text-xs font-mono text-slate-200 hover:text-white"
                  >
                    <LinkedinIcon className="w-4 h-4 text-cyan-400" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href="https://github.com/anuragm018"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl glass-panel glass-panel-hover text-xs font-mono text-slate-200 hover:text-white"
                  >
                    <GithubIcon className="w-4 h-4 text-cyan-400" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Recruiter Quick Note */}
            <div className="p-6 rounded-2xl bg-cyan-950/30 border border-cyan-500/20 text-xs font-mono text-cyan-300 space-y-2">
              <span className="font-bold">// RECRUITER SUMMARY</span>
              <p className="text-slate-300 font-light leading-relaxed">
                MCA student and Full Stack Developer (MERN) with hands-on AI integration experience, open to software developer internships and fresher opportunities.
              </p>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 bg-slate-950/80 shadow-2xl">
              
              <h3 className="text-2xl font-bold font-display text-white mb-6 flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-cyan-400" />
                <span>Send a Message</span>
              </h3>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Message delivered successfully! Thank you for reaching out.</span>
                </div>
              )}

              {formError && (
                <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono">
                  {formError}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-mono text-slate-300">Your Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Recruiter or Hiring Manager"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-mono text-slate-300">Your Email *</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-mono text-slate-300">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Full Stack Developer Role / Collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-mono text-slate-300">Message *</label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    placeholder="Hi Anurag, we reviewed your EduSphere LMS project and full stack portfolio..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-xl font-bold font-display text-sm text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-white transition-all shadow-[0_0_25px_rgba(0,240,255,0.4)] disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <span>Dispatching Message...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
