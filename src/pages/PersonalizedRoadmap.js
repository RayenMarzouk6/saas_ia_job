import React from 'react';
import { useNavigate } from 'react-router-dom';

const PersonalizedRoadmap = () => {
  const navigate = useNavigate();

  const handleStartLearning = () => {
    navigate('/topic-detail');
  };

  return (
    <div className="bg-background font-body-md text-on-surface min-h-screen flex">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-between px-8 h-16 w-full">
        <div className="flex items-center gap-12">
          <span className="text-xl font-black bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent">KarierAI</span>
          <div className="hidden md:flex items-center gap-8 font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight">
            <a className="text-slate-500 hover:bg-slate-50 hover:text-indigo-600 transition-all duration-200 px-2 py-1 rounded" href="/dashboard">Dashboard</a>
            <a className="text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 px-2 py-1" href="#">Roadmap</a>
            <a className="text-slate-500 hover:bg-slate-50 hover:text-indigo-600 transition-all duration-200 px-2 py-1 rounded" href="/skill-gap">Skill Gap</a>
            <a className="text-slate-500 hover:bg-slate-50 hover:text-indigo-600 transition-all duration-200 px-2 py-1 rounded" href="#">Mentors</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all active:scale-95">
            <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
          </button>
          <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all active:scale-95">
            <span className="material-symbols-outlined" data-icon="settings">settings</span>
          </button>
          <div className="h-8 w-8 rounded-full overflow-hidden border border-slate-200">
            <img alt="Ahmed - Cloud &amp; DevOps Specialist" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUIIykIZywW0tzPFqjdEW5ECpApJXZEwXgfC4cD2PNYMgMhz1gju9RUVne0-qTpaXm71frJUDoXKmsLD3HHza12iAAZrpw80ShYcFDi2Uu1b903bnMQ0MasVO-ExSvP3ATZQogidLOsyDssZHjy4kHVMxokiC8zAp7Se5dKkSJpQ-dFltOSF31CyQEBQnLjjtDiE_t9XU3HUSmocreNE0trNy6gxlO65tY0NJDLPI7ujoEMEkuANd0gwFqS6WV-izdkptfqVks2y5w" />
          </div>
        </div>
      </nav>

      {/* SideNavBar */}
      <aside className="h-screen w-64 border-r fixed left-0 top-0 pt-20 bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 flex flex-col py-4 gap-2 hidden lg:flex">
        <div className="px-6 mb-8 flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-violet-600 flex items-center justify-center text-white shadow-lg">
            <span className="material-symbols-outlined" data-icon="auto_awesome">auto_awesome</span>
          </div>
          <div>
            <p className="font-['Plus_Jakarta_Sans'] text-[13px] font-semibold text-on-surface">Ahmed</p>
            <p className="text-[11px] text-slate-500">Cloud &amp; DevOps</p>
          </div>
        </div>
        <nav className="flex-1 flex flex-col px-2">
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-100 transition-colors mx-2 my-1 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold" href="/dashboard">
            <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
            <span>Overview</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 bg-white text-violet-600 shadow-sm rounded-lg mx-2 my-1 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold" href="#">
            <span className="material-symbols-outlined" data-icon="route">route</span>
            <span>Career Path</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-100 transition-colors mx-2 my-1 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold" href="/skill-gap">
            <span className="material-symbols-outlined" data-icon="psychology">psychology</span>
            <span>Skill Lab</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-100 transition-colors mx-2 my-1 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold" href="#">
            <span className="material-symbols-outlined" data-icon="auto_awesome">auto_awesome</span>
            <span>AI Insights</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-100 transition-colors mx-2 my-1 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold" href="#">
            <span className="material-symbols-outlined" data-icon="work_outline">work_outline</span>
            <span>Job Matching</span>
          </a>
        </nav>
        <div className="px-4 py-4">
          <div className="bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl p-4 text-white shadow-xl">
            <p className="text-xs font-bold mb-1">Upgrade to Pro</p>
            <p className="text-[10px] opacity-80 mb-3">Get unlimited AI mentoring and roadmap optimizations.</p>
            <button className="w-full py-2 bg-white/20 backdrop-blur rounded-lg text-[11px] font-bold hover:bg-white/30 transition-all">Upgrade Now</button>
          </div>
        </div>
        <div className="mt-auto px-2 pb-4">
          <a className="flex items-center gap-3 px-4 py-2 text-slate-500 hover:bg-slate-100 transition-colors mx-2 my-1 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold" href="#">
            <span className="material-symbols-outlined" data-icon="help_outline">help_outline</span>
            <span>Help Center</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-2 text-slate-500 hover:bg-slate-100 transition-colors mx-2 my-1 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold" href="#">
            <span className="material-symbols-outlined" data-icon="logout">logout</span>
            <span>Logout</span>
          </a>
        </div>
      </aside>

      {/* Main Canvas */}
      <main className="lg:ml-64 pt-24 px-8 pb-16 min-h-screen w-full">
        {/* Header Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex items-center gap-2 text-violet-600 mb-2">
            <span className="material-symbols-outlined text-sm" data-icon="auto_awesome">auto_awesome</span>
            <span className="text-label-caps font-label-caps tracking-widest">AI-GENERATED PATHWAY</span>
          </div>
          <h1 className="font-h1 text-h1 text-on-background mb-4">Cloud &amp; DevOps Specialist Roadmap</h1>
          <p className="font-body-lg text-body-lg text-outline max-w-2xl">
            We've analyzed your current skills in Python and Basic Networking. This personalized 8-week journey will bridge your gap to becoming a Cloud Engineer.
          </p>
        </div>

        {/* Roadmap Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-6 top-8 bottom-8 w-1 bg-gradient-to-b from-indigo-500 to-purple-500 opacity-20 rounded-full"></div>

          {/* Step 1: Git & GitHub */}
          <div className="relative pl-20 mb-12 group cursor-pointer" onClick={() => navigate('/topic-detail')}>
            <div className="absolute left-0 top-2 w-12 h-12 bg-white rounded-xl shadow-lg border border-slate-200 flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-violet-600" data-icon="code">code</span>
            </div>
            <div className="absolute left-[22px] top-6 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white z-20"></div>
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-[0_10px_30px_rgba(26,26,46,0.04)] border border-slate-200/50 hover:shadow-[0_15px_40px_rgba(124,58,237,0.1)] transition-all">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-h3 text-h3 text-on-surface">Git &amp; GitHub Basics</h3>
                <span className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-[12px] font-bold">1 week</span>
              </div>
              <p className="text-body-md text-outline mb-4">Master version control, branching strategies, and collaborative workflows that form the backbone of modern DevOps.</p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">Branching</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">Pull Requests</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">Merge Conflicts</span>
              </div>
            </div>
          </div>

          {/* Step 2: Linux Fundamentals */}
          <div className="relative pl-20 mb-12 group cursor-pointer">
            <div className="absolute left-0 top-2 w-12 h-12 bg-white rounded-xl shadow-lg border border-slate-200 flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-violet-600" data-icon="terminal">terminal</span>
            </div>
            <div className="absolute left-[22px] top-6 w-3 h-3 bg-slate-300 rounded-full border-2 border-white z-20"></div>
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-[0_10px_30px_rgba(26,26,46,0.04)] border border-slate-200/50 hover:shadow-[0_15px_40px_rgba(124,58,237,0.1)] transition-all">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-h3 text-h3 text-on-surface">Linux Fundamentals</h3>
                <span className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-[12px] font-bold">1 week</span>
              </div>
              <p className="text-body-md text-outline mb-4">The operating system of the cloud. Learn the command line, file systems, permissions, and shell scripting.</p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">Bash</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">SSH</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">Process Mgmt</span>
              </div>
            </div>
          </div>

          {/* Step 3: Networking Basics */}
          <div className="relative pl-20 mb-12 group cursor-pointer">
            <div className="absolute left-0 top-2 w-12 h-12 bg-white rounded-xl shadow-lg border border-slate-200 flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-violet-600" data-icon="lan">lan</span>
            </div>
            <div className="absolute left-[22px] top-6 w-3 h-3 bg-slate-300 rounded-full border-2 border-white z-20"></div>
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-[0_10px_30px_rgba(26,26,46,0.04)] border border-slate-200/50 hover:shadow-[0_15px_40px_rgba(124,58,237,0.1)] transition-all">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-h3 text-h3 text-on-surface">Networking Basics</h3>
                <span className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-[12px] font-bold">4 days</span>
              </div>
              <p className="text-body-md text-outline mb-4">Understand how data moves across the internet. IP addressing, DNS, HTTP/S, and Load Balancing.</p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">TCP/IP</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">DNS</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">Subnetting</span>
              </div>
            </div>
          </div>

          {/* Step 4: Docker & Containers */}
          <div className="relative pl-20 mb-12 group cursor-pointer">
            <div className="absolute left-0 top-2 w-12 h-12 bg-white rounded-xl shadow-lg border border-slate-200 flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-violet-600" data-icon="inventory_2">inventory_2</span>
            </div>
            <div className="absolute left-[22px] top-6 w-3 h-3 bg-slate-300 rounded-full border-2 border-white z-20"></div>
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-[0_10px_30px_rgba(26,26,46,0.04)] border border-slate-200/50 hover:shadow-[0_15px_40px_rgba(124,58,237,0.1)] transition-all">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-h3 text-h3 text-on-surface">Docker &amp; Containers</h3>
                  <span className="material-symbols-outlined text-amber-500 text-sm" data-icon="stars" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
                </div>
                <span className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-[12px] font-bold">1.5 weeks</span>
              </div>
              <p className="text-body-md text-outline mb-4">Learn to containerize applications. Building images, managing containers, and Docker Compose for local development.</p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">Images</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">Volumes</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">Networking</span>
              </div>
            </div>
          </div>

          {/* Step 5: CI/CD */}
          <div className="relative pl-20 mb-12 group cursor-pointer">
            <div className="absolute left-0 top-2 w-12 h-12 bg-white rounded-xl shadow-lg border border-slate-200 flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-violet-600" data-icon="sync_alt">sync_alt</span>
            </div>
            <div className="absolute left-[22px] top-6 w-3 h-3 bg-slate-300 rounded-full border-2 border-white z-20"></div>
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-[0_10px_30px_rgba(26,26,46,0.04)] border border-slate-200/50 hover:shadow-[0_15px_40px_rgba(124,58,237,0.1)] transition-all">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-h3 text-h3 text-on-surface">CI/CD</h3>
                <span className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-[12px] font-bold">1 week</span>
              </div>
              <p className="text-body-md text-outline mb-4">Automate your deployments using GitHub Actions. Create pipelines that test, build, and deploy code automatically.</p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">Workflows</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">Secrets</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">Artifacts</span>
              </div>
            </div>
          </div>

          {/* Step 6: AWS Fundamentals */}
          <div className="relative pl-20 mb-12 group cursor-pointer">
            <div className="absolute left-0 top-2 w-12 h-12 bg-white rounded-xl shadow-lg border border-slate-200 flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-violet-600" data-icon="cloud">cloud</span>
            </div>
            <div className="absolute left-[22px] top-6 w-3 h-3 bg-slate-300 rounded-full border-2 border-white z-20"></div>
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-[0_10px_30px_rgba(26,26,46,0.04)] border border-slate-200/50 hover:shadow-[0_15px_40px_rgba(124,58,237,0.1)] transition-all">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-h3 text-h3 text-on-surface">AWS Fundamentals</h3>
                <span className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-[12px] font-bold">2 weeks</span>
              </div>
              <p className="text-body-md text-outline mb-4">Deep dive into the world's leading cloud provider. EC2, S3, RDS, and IAM for secure resource management.</p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">IAM</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">VPC</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">S3 Bucket</span>
              </div>
            </div>
          </div>

          {/* Step 7: Infrastructure as Code */}
          <div className="relative pl-20 mb-12 group cursor-pointer">
            <div className="absolute left-0 top-2 w-12 h-12 bg-white rounded-xl shadow-lg border border-slate-200 flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-violet-600" data-icon="architecture">architecture</span>
            </div>
            <div className="absolute left-[22px] top-6 w-3 h-3 bg-slate-300 rounded-full border-2 border-white z-20"></div>
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-[0_10px_30px_rgba(26,26,46,0.04)] border border-slate-200/50 hover:shadow-[0_15px_40px_rgba(124,58,237,0.1)] transition-all">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-h3 text-h3 text-on-surface">Infrastructure as Code</h3>
                <span className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-[12px] font-bold">1.5 weeks</span>
              </div>
              <p className="text-body-md text-outline mb-4">Manage infrastructure through code. Introduction to Terraform and Ansible for reproducible cloud environments.</p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">Terraform</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">State Files</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[11px] font-semibold">Provisioning</span>
              </div>
            </div>
          </div>
        </div>

        {/* Start Learning Action */}
        <div className="max-w-4xl mx-auto flex flex-col items-center mt-8">
          <button 
            onClick={handleStartLearning}
            className="px-12 py-4 bg-gradient-to-r from-violet-600 to-blue-500 text-white rounded-xl font-bold shadow-lg hover:brightness-110 hover:shadow-indigo-500/20 active:scale-95 transition-all flex items-center gap-2"
          >
            Start Learning
            <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
          </button>
          <p className="mt-4 text-slate-400 text-sm">Estimated Completion: August 24, 2024</p>
        </div>
      </main>

      {/* FAB */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-violet-600 text-white rounded-full shadow-2xl flex items-center justify-center active:scale-95 transition-transform z-50">
        <span className="material-symbols-outlined" data-icon="smart_toy" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
      </button>
    </div>
  );
};

export default PersonalizedRoadmap;
