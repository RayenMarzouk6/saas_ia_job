import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background font-body-md text-on-background selection:bg-primary-fixed min-h-screen">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-between px-8 h-16 w-full">
          <div className="flex items-center gap-xl">
            <span className="text-xl font-black bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent">KarierAI</span>
            <nav className="hidden md:flex items-center gap-lg">
              <a className="font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 h-16 flex items-center" href="#">Dashboard</a>
              <a className="font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:text-indigo-600 transition-all duration-200 h-16 flex items-center px-2" href="#">Roadmap</a>
              <a className="font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:text-indigo-600 transition-all duration-200 h-16 flex items-center px-2" href="#">Skill Gap</a>
              <a className="font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:text-indigo-600 transition-all duration-200 h-16 flex items-center px-2" href="#">Mentors</a>
            </nav>
          </div>
          <div className="flex items-center gap-md">
            <button className="p-2 rounded-full hover:bg-slate-50 transition-all text-outline active:scale-95">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="p-2 rounded-full hover:bg-slate-50 transition-all text-outline active:scale-95">
              <span className="material-symbols-outlined">settings</span>
            </button>
            <div className="h-8 w-8 rounded-full overflow-hidden border border-outline-variant">
              <img alt="Ahmed - Cloud & DevOps Specialist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6iTRjuTNBd64LxN3EeMHIBThMxou5Z6ujwnaG2s5SzGjB1NRUzlXFEqBCuKm6ElPc7FlbvyuVL0MNPL3ivmnPjMC5zah9QtooiCBop67TT4NOYMNng1u0seUClMVMSPzSsJwPzt2CHqE0sMc45-yG-Rpb0-tcCdzzCi0AFtNzC0y6dzAWKztTsQLllURiq0HlVCvJ-mLkTkH5IkJGZI0gixQNXsi4NxBnJuk3sD6WvJqI99vA2H6XosUfsPxAjFz0qTjeqm90IDKM" />
            </div>
          </div>
        </div>
      </header>

      {/* SideNavBar */}
      <aside className="h-screen w-64 border-r border-slate-200 dark:border-slate-800 fixed left-0 top-0 pt-20 bg-slate-50 dark:bg-slate-900/50 flex flex-col py-4 gap-2 hidden lg:flex">
        <div className="px-6 mb-8">
          <h2 className="font-h2 text-h3 text-on-background">Ahmed</h2>
          <p className="text-label-caps text-outline">Cloud &amp; DevOps</p>
        </div>
        <nav className="flex-1 space-y-1">
          <a className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-800 text-violet-600 dark:text-violet-300 shadow-sm rounded-lg mx-2 my-1 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold" href="#">
            <span className="material-symbols-outlined">dashboard</span>
            <span>Overview</span>
          </a>
          <a onClick={() => navigate('/roadmap')} className="cursor-pointer flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 mx-2 my-1 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold hover:bg-slate-100 transition-colors group">
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform duration-200">route</span>
            <span>Career Path</span>
          </a>
          <a onClick={() => navigate('/skill-assessment')} className="cursor-pointer flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 mx-2 my-1 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold hover:bg-slate-100 transition-colors group">
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform duration-200">psychology</span>
            <span>Skill Lab</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 mx-2 my-1 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold hover:bg-slate-100 transition-colors group" href="#">
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform duration-200">auto_awesome</span>
            <span>AI Insights</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 mx-2 my-1 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold hover:bg-slate-100 transition-colors group" href="#">
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform duration-200">work_outline</span>
            <span>Job Matching</span>
          </a>
        </nav>
        <div className="px-4 mt-auto space-y-4">
          <div className="bg-gradient-to-br from-violet-600 to-blue-500 p-4 rounded-xl text-white shadow-lg shadow-violet-200/50">
            <p className="text-body-md font-semibold mb-2">Upgrade to Pro</p>
            <p className="text-[11px] opacity-90 mb-3">Unlock advanced AI analysis and mentor matching.</p>
            <button className="w-full py-2 bg-white text-violet-600 rounded-lg text-[12px] font-bold active:scale-95 transition-transform">Get Started</button>
          </div>
          <div className="pt-4 border-t border-slate-200">
            <a className="flex items-center gap-3 px-2 py-2 text-slate-500 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold hover:text-violet-600 transition-colors" href="#">
              <span className="material-symbols-outlined">help_outline</span>
              <span>Help Center</span>
            </a>
            <a className="flex items-center gap-3 px-2 py-2 text-slate-500 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold hover:text-error transition-colors" href="#">
              <span className="material-symbols-outlined">logout</span>
              <span>Logout</span>
            </a>
          </div>
        </div>
      </aside>

      {/* Main Canvas */}
      <main className="lg:ml-64 pt-24 px-8 pb-12 min-h-screen">
        <div className="max-w-5xl mx-auto">
          {/* Hero Header */}
          <header className="mb-xxl">
            <h1 className="font-h1 text-h1 text-on-background mb-sm">Welcome back, Ahmed</h1>
            <div className="flex items-center gap-sm">
              <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-label-caps">Cloud &amp; DevOps Specialist</span>
              <span className="text-outline">•</span>
              <span className="text-body-md text-outline">Level 4 Explorer</span>
            </div>
          </header>

          {/* AI Input Section */}
          <section className="mb-xxl">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-blue-500 rounded-2xl blur opacity-10 group-focus-within:opacity-20 transition duration-500"></div>
              <div className="relative ai-glow-focus bg-white border border-outline-variant rounded-2xl p-4 transition-all duration-300">
                <div className="flex items-start gap-md">
                  <div className="mt-2 p-2 bg-primary-container rounded-lg text-on-primary-container shadow-sm">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                  </div>
                  <textarea className="w-full bg-transparent border-none focus:ring-0 text-body-lg placeholder:text-outline py-2 resize-none h-32 outline-none" placeholder="Ask KarierAI to analyze your path, suggest skills, or review your recent progress..."></textarea>
                </div>
                <div className="flex items-center justify-between mt-md border-t border-slate-50 pt-md">
                  <div className="flex gap-sm">
                    <button className="p-2 rounded-lg hover:bg-slate-50 text-outline transition-colors">
                      <span className="material-symbols-outlined">attach_file</span>
                    </button>
                    <button className="p-2 rounded-lg hover:bg-slate-50 text-outline transition-colors">
                      <span className="material-symbols-outlined">mic</span>
                    </button>
                  </div>
                  <button className="flex items-center gap-sm px-6 py-2.5 bg-gradient-to-r from-violet-600 to-blue-500 text-white rounded-lg font-semibold active:scale-95 transition-all shadow-md shadow-violet-200">
                    <span className="text-sm">Generate Insights</span>
                    <span className="material-symbols-outlined text-[18px]">send</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Feature Cards Bento */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            {/* Card 1 */}
            <div 
              onClick={() => navigate('/roadmap')}
              className="group relative overflow-hidden bg-inverse-surface rounded-2xl p-xl transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10 cursor-pointer border border-white/5"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/20 to-transparent blur-3xl rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mb-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="material-symbols-outlined text-white">route</span>
                </div>
                <h3 className="font-h3 text-h3 text-white mb-sm">Find Your Dream Job</h3>
                <p className="text-body-md text-slate-400 mb-xl">AI-powered job matching based on your evolving skill graph and market trends.</p>
                <div className="flex items-center text-primary-fixed-dim font-semibold gap-2 group-hover:gap-4 transition-all">
                  <span>Explore roles</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div 
              onClick={() => navigate('/cv-analysis')}
              className="group relative overflow-hidden bg-inverse-surface rounded-2xl p-xl transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 cursor-pointer border border-white/5"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-transparent blur-3xl rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="material-symbols-outlined text-white">description</span>
                </div>
                <h3 className="font-h3 text-h3 text-white mb-sm">Analyze My CV</h3>
                <p className="text-body-md text-slate-400 mb-xl">Upload your resume to get instant feedback and score your alignment with target roles.</p>
                <div className="flex items-center text-secondary-fixed-dim font-semibold gap-2 group-hover:gap-4 transition-all">
                  <span>Upload document</span>
                  <span className="material-symbols-outlined text-[18px]">upload_file</span>
                </div>
              </div>
            </div>
          </section>

          {/* Secondary Insight Strip */}
          <section className="mt-xl">
            <div className="bg-white/70 backdrop-blur-xl border border-outline-variant rounded-2xl p-lg flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-md">
                <div className="w-10 h-10 rounded-full bg-tertiary-container/20 flex items-center justify-center text-tertiary shrink-0">
                  <span className="material-symbols-outlined">trending_up</span>
                </div>
                <div>
                  <p className="font-h3 text-[16px] text-on-surface">Skill Gaps identified in AWS Lambda</p>
                  <p className="text-body-md text-outline">Market demand for your role has increased by 12% this month.</p>
                </div>
              </div>
              <button 
                onClick={() => navigate('/skill-gap')}
                className="shrink-0 px-4 py-2 border border-outline rounded-lg text-label-caps hover:bg-surface-variant transition-colors"
              >
                View Detailed Report
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
