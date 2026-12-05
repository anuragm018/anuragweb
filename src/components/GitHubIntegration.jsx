import React, { useEffect, useState } from 'react';
import { Star, GitFork, BookOpen, ExternalLink, RefreshCw, Code2, Users } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function GitHubIntegration() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchGitHubData = async () => {
    setLoading(true);
    setError(false);
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch('https://api.github.com/users/anuragm018'),
        fetch('https://api.github.com/users/anuragm018/repos?sort=updated&per_page=6')
      ]);

      if (!userRes.ok) throw new Error('GitHub user fetch failed');
      const userData = await userRes.json();
      const reposData = reposRes.ok ? await reposRes.json() : [];

      setProfile(userData);
      setRepos(Array.isArray(reposData) ? reposData : []);
    } catch (err) {
      console.warn('GitHub API fetch fallback:', err);
      setError(true);
      // Fallback state if API rate-limited
      setProfile({
        login: 'anuragm018',
        name: 'Anurag',
        public_repos: 12,
        followers: 15,
        following: 18,
        html_url: 'https://github.com/anuragm018',
        bio: 'Full Stack Developer | MERN Stack | AI Integration Enthusiast'
      });
      setRepos([
        {
          id: 1,
          name: 'fitly',
          description: 'AI-powered resume analyzer that compares resumes with job descriptions and generates match insights.',
          html_url: 'https://github.com/anuragm018/fitly',
          language: 'JavaScript',
          stargazers_count: 0,
          forks_count: 0
        },
        {
          id: 2,
          name: 'EduSphere-LMS',
          description: 'Full Stack Learning Management System built with React, Node.js, Express, and MongoDB.',
          html_url: 'https://github.com/anuragm018',
          language: 'JavaScript',
          stargazers_count: 0,
          forks_count: 0
        },
        {
          id: 3,
          name: 'portfolio',
          description: 'Personal developer portfolio built with React, Vite, Tailwind CSS, and Three.js.',
          html_url: 'https://github.com/anuragm018',
          language: 'JavaScript',
          stargazers_count: 0,
          forks_count: 0
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGitHubData();
  }, []);

  return (
    <section className="py-24 relative overflow-hidden bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <GithubIcon className="w-3.5 h-3.5" />
            <span>LIVE GITHUB INTEGRATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
            GITHUB <span className="text-gradient-cyan">PRESENCE</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-light">
            Real-time public repository data fetched dynamically for <span className="text-cyan-400 font-mono">@anuragm018</span>.
          </p>
        </div>

        {/* Profile Card & Stats Header */}
        {profile && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 mb-8 bg-slate-950/80 flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <GithubIcon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display text-white">{profile.name || 'Anurag'}</h3>
                <a
                  href={profile.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1"
                >
                  @{profile.login} <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 w-full md:w-auto text-center">
              <div className="p-3 rounded-xl bg-slate-900 border border-white/5">
                <span className="text-[10px] font-mono text-slate-400 block">PUBLIC REPOS</span>
                <span className="text-lg font-bold font-display text-cyan-400">{profile.public_repos}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-white/5">
                <span className="text-[10px] font-mono text-slate-400 block">FOLLOWERS</span>
                <span className="text-lg font-bold font-display text-purple-400">{profile.followers}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-white/5">
                <span className="text-[10px] font-mono text-slate-400 block">FOLLOWING</span>
                <span className="text-lg font-bold font-display text-emerald-400">{profile.following}</span>
              </div>
            </div>

          </div>
        )}

        {/* Repos Grid */}
        {loading ? (
          <div className="text-center py-12 space-y-3">
            <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin mx-auto" />
            <p className="text-xs font-mono text-slate-400">Fetching live GitHub repository data...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo) => (
              <div
                key={repo.id}
                className="glass-panel glass-panel-hover rounded-2xl p-6 border border-white/10 flex flex-col justify-between bg-slate-950/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <BookOpen className="w-4 h-4 text-cyan-400" />
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950 border border-cyan-500/30 text-cyan-300">
                      {repo.language || 'Code'}
                    </span>
                  </div>

                  <h4 className="text-base font-bold font-display text-white mb-2 truncate">
                    {repo.name}
                  </h4>

                  <p className="text-xs text-slate-400 font-light leading-relaxed line-clamp-2 mb-4">
                    {repo.description || 'Public GitHub repository project.'}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400" />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3.5 h-3.5 text-purple-400" />
                      {repo.forks_count}
                    </span>
                  </div>

                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-white transition-colors flex items-center gap-1 text-[11px]"
                  >
                    Repository <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
