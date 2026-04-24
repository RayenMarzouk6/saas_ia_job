import React from 'react';
import { useNavigate } from 'react-router-dom';

const SkillGap = () => {
  const navigate = useNavigate();

  const handleGenerateRoadmap = () => {
    navigate('/roadmap');
  };

  return (
    <div className="bg-background font-body-md text-on-background min-h-screen flex">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-between px-8 h-16">
        <div className="flex items-center gap-8">
          <span className="text-xl font-black bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent font-h2">KarierAI</span>
          <div className="hidden md:flex items-center gap-6">
            <a className="text-slate-500 font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight hover:text-indigo-600 transition-all duration-200" href="#">Dashboard</a>
            <a className="text-slate-500 font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight hover:text-indigo-600 transition-all duration-200" href="#">Roadmap</a>
            <a className="text-indigo-600 border-b-2 border-indigo-600 font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight h-16 flex items-center" href="#">Skill Gap</a>
            <a className="text-slate-500 font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight hover:text-indigo-600 transition-all duration-200" href="#">Mentors</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all active:scale-95">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all active:scale-95">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <div className="h-8 w-8 rounded-full bg-slate-200 overflow-hidden border border-slate-200">
            <img alt="Ahmed - Cloud &amp; DevOps Specialist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDO_dNzQAwf5pdeCRb_qpBGjVI0Cc4bdccUz5XerkGCWdPGFQ8Iz5j9pzV7x2yCgPn2ptB5l98GgnnV4A5GZSdG2GmFdn2sIDAQ5slKtJl2AEnaRqedxw3jFGFc65DV5N0HtXjA3n_KwwUmrMCYMZH8lg-AoBUZT7cx1KuD6ZVxT9u9fAG9DBGZi4WNq6itkO1ZF_FXDieTrGgQaBX7fkRzBqwgddJkfWQGw-W5AjOCQNdsZyJ4mtJTOcJTGE-iNOHgN4ylSkgogxlA" />
          </div>
        </div>
      </nav>

      {/* SideNavBar (Hidden on small screens) */}
      <aside className="hidden lg:flex h-screen w-64 border-r fixed left-0 top-0 pt-20 bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 flex-col py-4 gap-2">
        <div className="px-6 mb-8">
          <h4 className="font-h3 text-h3 text-on-surface">Ahmed</h4>
          <p className="text-on-surface-variant text-sm">Cloud &amp; DevOps</p>
        </div>
        <nav className="flex-1 px-2 flex flex-col gap-1">
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold hover:bg-slate-100 transition-colors group rounded-lg" href="/dashboard">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="group-hover:translate-x-1 transition-transform">Overview</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold hover:bg-slate-100 transition-colors group rounded-lg" href="#">
            <span className="material-symbols-outlined">route</span>
            <span className="group-hover:translate-x-1 transition-transform">Career Path</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 bg-white text-violet-600 shadow-sm font-['Plus_Jakarta_Sans'] text-[13px] font-semibold rounded-lg group" href="#">
            <span className="material-symbols-outlined">psychology</span>
            <span className="group-hover:translate-x-1 transition-transform">Skill Lab</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold hover:bg-slate-100 transition-colors group rounded-lg" href="#">
            <span className="material-symbols-outlined">auto_awesome</span>
            <span className="group-hover:translate-x-1 transition-transform">AI Insights</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold hover:bg-slate-100 transition-colors group rounded-lg" href="#">
            <span className="material-symbols-outlined">work_outline</span>
            <span className="group-hover:translate-x-1 transition-transform">Job Matching</span>
          </a>
        </nav>
        <div className="mt-auto px-4 pb-4">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-4 rounded-xl text-white">
            <p className="text-xs font-semibold mb-2 opacity-80 uppercase tracking-wider">AI Powered</p>
            <p className="font-bold text-sm mb-4">Upgrade to Pro for personalized career coaching.</p>
            <button className="w-full bg-white text-indigo-700 py-2 rounded-lg font-bold text-xs hover:bg-indigo-50 transition-colors">Upgrade to Pro</button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:pl-64 pt-24 px-8 pb-12 w-full">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-xl gap-lg">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary-container/10 px-3 py-1 rounded-full mb-sm">
                <span className="material-symbols-outlined text-primary text-[18px]">analytics</span>
                <span className="text-primary font-label-caps text-label-caps">AI Analysis Complete</span>
              </div>
              <h1 className="font-h1 text-h1 text-on-surface">Your Skill Gaps (Cloud &amp; DevOps)</h1>
              <p className="text-on-surface-variant text-body-lg max-w-2xl mt-sm">
                Based on your profile and target role as a Senior Cloud Engineer, we've identified key technical areas that require immediate attention.
              </p>
            </div>
            <button 
              onClick={handleGenerateRoadmap}
              className="bg-gradient-to-r from-violet-600 to-blue-500 text-white px-lg py-md rounded-lg font-h3 flex items-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-indigo-200 active:scale-95"
            >
              <span className="material-symbols-outlined">magic_button</span>
              Generate Roadmap
            </button>
          </div>

          {/* Bento Grid Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
            {/* Main Skill Breakdown (Column Span 8) */}
            <div className="md:col-span-8 space-y-lg">
              <div className="bg-white/70 backdrop-blur-md border border-slate-200/50 shadow-sm p-xl rounded-xl">
                <h3 className="font-h3 text-h3 mb-xl flex items-center gap-2">
                  <span className="material-symbols-outlined text-outline">bar_chart</span>
                  Technical Proficiency Gaps
                </h3>
                
                {/* Skill Progress List */}
                <div className="space-y-xl">
                  {/* Linux Fundamentals (30%) */}
                  <div className="space-y-sm">
                    <div className="flex justify-between items-center">
                      <span className="font-h2 text-body-lg font-semibold text-on-surface">Linux Fundamentals</span>
                      <span className="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-label-caps">30% Complete</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-tertiary-container w-[30%] rounded-full shadow-sm"></div>
                    </div>
                    <p className="text-xs text-on-surface-variant">Focus area: Shell scripting and system administration.</p>
                  </div>

                  {/* Git & Version Control (20%) */}
                  <div className="space-y-sm">
                    <div className="flex justify-between items-center">
                      <span className="font-h2 text-body-lg font-semibold text-on-surface">Git &amp; Version Control</span>
                      <span className="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-label-caps">20% Complete</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-tertiary-container w-[20%] rounded-full shadow-sm"></div>
                    </div>
                    <p className="text-xs text-on-surface-variant">Focus area: Advanced rebase and conflict resolution.</p>
                  </div>

                  {/* Docker & Containers (10%) */}
                  <div className="space-y-sm">
                    <div className="flex justify-between items-center">
                      <span className="font-h2 text-body-lg font-semibold text-on-surface">Docker &amp; Containers</span>
                      <span className="bg-error-container text-on-error-container px-3 py-1 rounded-full text-label-caps">10% Complete</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-error w-[10%] rounded-full shadow-sm"></div>
                    </div>
                    <p className="text-xs text-on-surface-variant">Critical gap: Understanding container orchestration.</p>
                  </div>

                  {/* CI/CD Basics (5%) */}
                  <div className="space-y-sm">
                    <div className="flex justify-between items-center">
                      <span className="font-h2 text-body-lg font-semibold text-on-surface">CI/CD Basics</span>
                      <span className="bg-error-container text-on-error-container px-3 py-1 rounded-full text-label-caps">5% Complete</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-error w-[5%] rounded-full shadow-sm"></div>
                    </div>
                    <p className="text-xs text-on-surface-variant">Critical gap: Pipeline automation and security scanning.</p>
                  </div>

                  {/* Cloud Platforms (AWS) (0%) */}
                  <div className="space-y-sm">
                    <div className="flex justify-between items-center">
                      <span className="font-h2 text-body-lg font-semibold text-on-surface">Cloud Platforms (AWS)</span>
                      <span className="bg-error-container text-on-error-container px-3 py-1 rounded-full text-label-caps">0% Complete</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-error w-[0%] rounded-full shadow-sm"></div>
                    </div>
                    <p className="text-xs text-on-surface-variant">Critical gap: Foundational knowledge of EC2, S3, and IAM.</p>
                  </div>
                </div>
              </div>

              {/* AI Contextual Insight */}
              <div className="bg-gradient-to-br from-violet-50 to-blue-50 border border-violet-100 p-xl rounded-xl shadow-[0_20px_40px_rgba(124,58,237,0.1)] relative overflow-hidden">
                <div className="relative z-10 flex gap-md">
                  <span className="material-symbols-outlined text-violet-600 text-xxl" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                  <div>
                    <h4 className="font-h3 text-h3 text-on-surface mb-sm">AI Recommendation</h4>
                    <p className="text-body-md text-on-surface-variant">
                      Your current path highlights a strong deficit in <strong className="text-primary">Containerization</strong> and <strong className="text-primary">Cloud Infrastructure</strong>. We suggest prioritizing the "Docker Foundations" module before tackling CI/CD, as it forms the bedrock of modern DevOps workflows.
                    </p>
                  </div>
                </div>
                <div className="absolute -right-10 -bottom-10 opacity-10">
                  <span className="material-symbols-outlined text-[160px]">psychology</span>
                </div>
              </div>
            </div>

            {/* Secondary Insights (Column Span 4) */}
            <div className="md:col-span-4 space-y-lg">
              {/* Impact Card */}
              <div className="bg-white/70 backdrop-blur-md border border-slate-200/50 shadow-sm p-lg rounded-xl">
                <h4 className="font-h3 text-h3 mb-md">Market Demand</h4>
                <div className="space-y-md">
                  <div className="flex items-center justify-between p-md bg-white rounded-lg border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-sm">
                      <span className="material-symbols-outlined text-emerald-600">trending_up</span>
                      <span className="text-body-md font-medium">Job Match</span>
                    </div>
                    <span className="text-h3 font-bold text-on-surface">12%</span>
                  </div>
                  <div className="flex items-center justify-between p-md bg-white rounded-lg border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-sm">
                      <span className="material-symbols-outlined text-blue-600">attach_money</span>
                      <span className="text-body-md font-medium">Salary Potential</span>
                    </div>
                    <span className="text-h3 font-bold text-on-surface">$85k+</span>
                  </div>
                </div>
                <p className="text-xs text-on-surface-variant mt-md text-center">Closing these gaps could increase matching jobs by 450%.</p>
              </div>

              {/* Next Learning Steps */}
              <div className="bg-white/70 backdrop-blur-md border border-slate-200/50 shadow-sm p-lg rounded-xl">
                <h4 className="font-h3 text-h3 mb-md">Quick Wins</h4>
                <ul className="space-y-md">
                  <li className="flex items-start gap-sm group cursor-pointer">
                    <div className="bg-indigo-100 text-indigo-700 p-2 rounded group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-[18px]">terminal</span>
                    </div>
                    <div>
                      <p className="text-body-md font-semibold text-on-surface">Linux Command Line</p>
                      <p className="text-xs text-on-surface-variant">Finish in 4 hours</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-sm group cursor-pointer">
                    <div className="bg-indigo-100 text-indigo-700 p-2 rounded group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-[18px]">hub</span>
                    </div>
                    <div>
                      <p className="text-body-md font-semibold text-on-surface">GitHub Workflow</p>
                      <p className="text-xs text-on-surface-variant">Finish in 2 hours</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Visual Visualization */}
              <div className="rounded-xl overflow-hidden shadow-sm border border-slate-200">
                <img alt="Data visualization dashboard" className="w-full h-48 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMr0YPETcIUdbhLgPbiHIAB7XThXwOnvwwLYEfVCOZnOpDhhkzDg3-napSvq0ggEnMpimr_eipClq6FSwR7e9oigNt6OfevoRSrYTdqnOOYljd1ogciguw5vkFTfOsR5LZO5MximCDQ90HNYtdo9MNLvVns-zJf_a3S7H_hsh8lkS-OdkwGArOXCE7M6nhSYPuIGH2XCpo-EHbWDLiAdp6HunbvLtITBzR9R33efbCNKdyntOGrRsbLb3O-n7npZhVqSseufYBBej1" />
                <div className="p-md bg-white">
                  <p className="text-body-md font-semibold text-on-surface">Career Trajectory</p>
                  <p className="text-xs text-on-surface-variant">Estimated 6 months to full proficiency.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SkillGap;
