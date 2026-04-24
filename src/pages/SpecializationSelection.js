import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SpecializationSelection = () => {
  const navigate = useNavigate();
  const [selectedSpec, setSelectedSpec] = useState('Cloud & DevOps');

  const handleSelectSpec = (spec) => {
    setSelectedSpec(spec);
  };

  const handleContinue = () => {
    navigate('/dashboard');
  };

  return (
    <div className="bg-background font-body-md text-on-surface antialiased min-h-screen">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 shadow-[0_1px_2px_rgba(0,0,0,0.05)] h-16 flex items-center justify-between px-8">
        <div className="flex items-center gap-8">
          <span className="text-xl font-black bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent font-h2">KarierAI</span>
          <nav className="hidden md:flex items-center gap-6">
            <a className="font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight text-slate-500 dark:text-slate-400 hover:text-indigo-600 transition-all duration-200" href="#">Dashboard</a>
            <a className="font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight text-slate-500 dark:text-slate-400 hover:text-indigo-600 transition-all duration-200" href="#">Roadmap</a>
            <a className="font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight text-slate-500 dark:text-slate-400 hover:text-indigo-600 transition-all duration-200" href="#">Skill Gap</a>
            <a className="font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight text-slate-500 dark:text-slate-400 hover:text-indigo-600 transition-all duration-200" href="#">Mentors</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all active:scale-95">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all active:scale-95">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <div className="h-8 w-8 rounded-full overflow-hidden border border-slate-200">
            <img alt="Ahmed Profile" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvXcewc9fx8A9Wp6QYv-ZEsbfm5yiRFfMX1f5hv6Xr1FhPYRysAPwtYhg8GrUuu0ZlF9OIbhvJmPMgZraMUDkEYTtFDlrSk_WXCTzR4Kf3BBCEUMYxZP1olGLpyE0TJNsk08PTE8LcGB5ck0Vsrtl0KN9vBoeu8d7uEW04fPGdAfYRZW9gM3lBCp53EuUF15tcmVaW2jRWrJHQtmq626ftBshl_0b-ggmHqkzWUeg3v1Y1qIXJaYHKvPd30J5uBvcwM988-f1q4ELy"/>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-xxl px-lg max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-xxl space-y-sm">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-container/10 text-primary rounded-full mb-md">
            <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            <span className="font-label-caps text-label-caps uppercase tracking-wider">Onboarding Phase 2</span>
          </div>
          <h1 className="font-h1 text-h1 text-on-background">Choose Your Specialization</h1>
          <p className="font-body-lg text-body-lg text-outline max-w-2xl mx-auto">Ahmed, we've analyzed your background in Cloud &amp; DevOps. Select your primary focus to tailor your AI career roadmap.</p>
        </div>

        {/* Specialization Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          
          {/* Web Development */}
          <div 
            onClick={() => handleSelectSpec('Web Development')}
            className={`group relative p-xl rounded-xl transition-all duration-300 cursor-pointer shadow-[0_10px_30px_rgba(26,26,46,0.04)] ${selectedSpec === 'Web Development' ? 'bg-white border-2 border-primary ring-4 ring-primary/5 active-glow' : 'bg-white border border-outline-variant hover:border-primary/30'}`}
          >
            {selectedSpec === 'Web Development' && (
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-blue-500 text-white px-4 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase">
                  Recommended For You
               </div>
            )}
            <div className={`mb-lg p-sm rounded-lg w-fit transition-colors ${selectedSpec === 'Web Development' ? 'bg-primary/10' : 'bg-slate-50 group-hover:bg-primary/5'}`}>
              <span className={`material-symbols-outlined text-[32px] ${selectedSpec === 'Web Development' ? 'text-primary' : 'text-primary'}`} style={selectedSpec === 'Web Development' ? { fontVariationSettings: "'FILL' 1" } : {}}>code</span>
            </div>
            <h3 className="font-h3 text-h3 mb-xs text-on-surface">Web Development</h3>
            <p className="font-body-md text-body-md text-outline">Build modern, scalable web applications using React, Node, and Next.js frameworks.</p>
            {selectedSpec === 'Web Development' && (
              <div className="mt-lg flex items-center gap-2 text-primary text-[13px] font-semibold">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Selected Focus
              </div>
            )}
          </div>

          {/* Data Science */}
          <div 
            onClick={() => handleSelectSpec('Data Science')}
            className={`group relative p-xl rounded-xl transition-all duration-300 cursor-pointer shadow-[0_10px_30px_rgba(26,26,46,0.04)] ${selectedSpec === 'Data Science' ? 'bg-white border-2 border-primary ring-4 ring-primary/5 active-glow' : 'bg-white border border-outline-variant hover:border-primary/30'}`}
          >
            {selectedSpec === 'Data Science' && (
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-blue-500 text-white px-4 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase">
                  Recommended For You
               </div>
            )}
            <div className={`mb-lg p-sm rounded-lg w-fit transition-colors ${selectedSpec === 'Data Science' ? 'bg-primary/10' : 'bg-slate-50 group-hover:bg-primary/5'}`}>
              <span className={`material-symbols-outlined text-[32px] ${selectedSpec === 'Data Science' ? 'text-primary' : 'text-primary'}`} style={selectedSpec === 'Data Science' ? { fontVariationSettings: "'FILL' 1" } : {}}>insights</span>
            </div>
            <h3 className="font-h3 text-h3 mb-xs text-on-surface">Data Science</h3>
            <p className="font-body-md text-body-md text-outline">Uncover hidden patterns and build predictive models using advanced statistical techniques.</p>
            {selectedSpec === 'Data Science' && (
              <div className="mt-lg flex items-center gap-2 text-primary text-[13px] font-semibold">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Selected Focus
              </div>
            )}
          </div>

          {/* Cloud & DevOps */}
          <div 
            onClick={() => handleSelectSpec('Cloud & DevOps')}
            className={`group relative p-xl rounded-xl transition-all duration-300 cursor-pointer shadow-[0_10px_30px_rgba(26,26,46,0.04)] ${selectedSpec === 'Cloud & DevOps' ? 'bg-white border-2 border-primary ring-4 ring-primary/5 active-glow' : 'bg-white border border-outline-variant hover:border-primary/30'}`}
          >
             {selectedSpec === 'Cloud & DevOps' && (
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-blue-500 text-white px-4 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase">
                  Recommended For You
               </div>
            )}
            <div className={`mb-lg p-sm rounded-lg w-fit transition-colors ${selectedSpec === 'Cloud & DevOps' ? 'bg-primary/10' : 'bg-slate-50 group-hover:bg-primary/5'}`}>
              <span className={`material-symbols-outlined text-[32px] ${selectedSpec === 'Cloud & DevOps' ? 'text-primary' : 'text-primary'}`} style={selectedSpec === 'Cloud & DevOps' ? { fontVariationSettings: "'FILL' 1" } : {}}>cloud_sync</span>
            </div>
            <h3 className="font-h3 text-h3 mb-xs text-on-surface">Cloud &amp; DevOps</h3>
            <p className="font-body-md text-body-md text-outline">Master AWS, Docker, and K8s to orchestrate high-availability systems and pipelines.</p>
            {selectedSpec === 'Cloud & DevOps' && (
              <div className="mt-lg flex items-center gap-2 text-primary text-[13px] font-semibold">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Selected Focus
              </div>
            )}
          </div>

          {/* Cybersecurity */}
          <div 
            onClick={() => handleSelectSpec('Cybersecurity')}
            className={`group relative p-xl rounded-xl transition-all duration-300 cursor-pointer shadow-[0_10px_30px_rgba(26,26,46,0.04)] ${selectedSpec === 'Cybersecurity' ? 'bg-white border-2 border-primary ring-4 ring-primary/5 active-glow' : 'bg-white border border-outline-variant hover:border-primary/30'}`}
          >
             {selectedSpec === 'Cybersecurity' && (
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-blue-500 text-white px-4 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase">
                  Recommended For You
               </div>
            )}
            <div className={`mb-lg p-sm rounded-lg w-fit transition-colors ${selectedSpec === 'Cybersecurity' ? 'bg-primary/10' : 'bg-slate-50 group-hover:bg-primary/5'}`}>
              <span className={`material-symbols-outlined text-[32px] ${selectedSpec === 'Cybersecurity' ? 'text-primary' : 'text-primary'}`} style={selectedSpec === 'Cybersecurity' ? { fontVariationSettings: "'FILL' 1" } : {}}>shield_person</span>
            </div>
            <h3 className="font-h3 text-h3 mb-xs text-on-surface">Cybersecurity</h3>
            <p className="font-body-md text-body-md text-outline">Protect digital assets and infrastructure from sophisticated cyber threats and vulnerabilities.</p>
            {selectedSpec === 'Cybersecurity' && (
              <div className="mt-lg flex items-center gap-2 text-primary text-[13px] font-semibold">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Selected Focus
              </div>
            )}
          </div>

          {/* UI/UX Design */}
          <div 
            onClick={() => handleSelectSpec('UI/UX Design')}
            className={`group relative p-xl rounded-xl transition-all duration-300 cursor-pointer shadow-[0_10px_30px_rgba(26,26,46,0.04)] ${selectedSpec === 'UI/UX Design' ? 'bg-white border-2 border-primary ring-4 ring-primary/5 active-glow' : 'bg-white border border-outline-variant hover:border-primary/30'}`}
          >
             {selectedSpec === 'UI/UX Design' && (
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-blue-500 text-white px-4 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase">
                  Recommended For You
               </div>
            )}
            <div className={`mb-lg p-sm rounded-lg w-fit transition-colors ${selectedSpec === 'UI/UX Design' ? 'bg-primary/10' : 'bg-slate-50 group-hover:bg-primary/5'}`}>
              <span className={`material-symbols-outlined text-[32px] ${selectedSpec === 'UI/UX Design' ? 'text-primary' : 'text-primary'}`} style={selectedSpec === 'UI/UX Design' ? { fontVariationSettings: "'FILL' 1" } : {}}>palette</span>
            </div>
            <h3 className="font-h3 text-h3 mb-xs text-on-surface">UI/UX Design</h3>
            <p className="font-body-md text-body-md text-outline">Craft beautiful, intuitive user experiences through research and high-fidelity prototyping.</p>
            {selectedSpec === 'UI/UX Design' && (
              <div className="mt-lg flex items-center gap-2 text-primary text-[13px] font-semibold">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Selected Focus
              </div>
            )}
          </div>

          {/* AI & Machine Learning */}
          <div 
            onClick={() => handleSelectSpec('AI & Machine Learning')}
            className={`group relative p-xl rounded-xl transition-all duration-300 cursor-pointer shadow-[0_10px_30px_rgba(26,26,46,0.04)] ${selectedSpec === 'AI & Machine Learning' ? 'bg-white border-2 border-primary ring-4 ring-primary/5 active-glow' : 'bg-white border border-outline-variant hover:border-primary/30'}`}
          >
             {selectedSpec === 'AI & Machine Learning' && (
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-blue-500 text-white px-4 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase">
                  Recommended For You
               </div>
            )}
            <div className={`mb-lg p-sm rounded-lg w-fit transition-colors ${selectedSpec === 'AI & Machine Learning' ? 'bg-primary/10' : 'bg-slate-50 group-hover:bg-primary/5'}`}>
              <span className={`material-symbols-outlined text-[32px] ${selectedSpec === 'AI & Machine Learning' ? 'text-primary' : 'text-primary'}`} style={selectedSpec === 'AI & Machine Learning' ? { fontVariationSettings: "'FILL' 1" } : {}}>psychology</span>
            </div>
            <h3 className="font-h3 text-h3 mb-xs text-on-surface">AI &amp; Machine Learning</h3>
            <p className="font-body-md text-body-md text-outline">Architect intelligent systems and neural networks to solve complex automation problems.</p>
             {selectedSpec === 'AI & Machine Learning' && (
              <div className="mt-lg flex items-center gap-2 text-primary text-[13px] font-semibold">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Selected Focus
              </div>
            )}
          </div>
        </div>

        {/* Action Section */}
        <div className="mt-xxl flex flex-col items-center gap-md">
          <button 
            onClick={handleContinue}
            className="w-full max-w-md py-4 rounded-lg bg-gradient-to-r from-violet-600 to-blue-500 text-white font-semibold text-body-lg shadow-lg shadow-primary/20 hover:brightness-110 transition-all active:scale-[0.98]"
          >
            Continue to Dashboard
          </button>
          <p className="font-label-caps text-label-caps text-outline uppercase">You can change this later in your profile settings</p>
        </div>
      </main>

      {/* Visual Accents (Glassmorphic) */}
      <div className="fixed -bottom-32 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10"></div>
      <div className="fixed -top-32 -right-32 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] -z-10"></div>
    </div>
  );
};

export default SpecializationSelection;
