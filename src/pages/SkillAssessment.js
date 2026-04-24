import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SkillAssessment = () => {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState('Beginner');

  const handleSelect = (option) => {
    setSelectedOption(option);
  };

  const handleContinue = () => {
    navigate('/skill-gap');
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="bg-surface font-body-md text-on-surface antialiased min-h-screen">
      {/* TopNavBar Execution */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 shadow-[0_1px_2px_rgba(0,0,0,0.05)] h-16">
        <nav className="flex items-center justify-between px-8 h-full max-w-[1440px] mx-auto">
          <div className="flex items-center gap-xl">
            <span className="text-xl font-black bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent font-['Plus_Jakarta_Sans']">KarierAI</span>
            <div className="hidden md:flex items-center gap-lg">
              <a className="text-slate-500 hover:text-indigo-600 transition-all duration-200 font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight" href="#">Dashboard</a>
              <a className="text-indigo-600 border-b-2 border-indigo-600 transition-all duration-200 font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight" href="#">Roadmap</a>
              <a className="text-slate-500 hover:text-indigo-600 transition-all duration-200 font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight" href="#">Skill Gap</a>
              <a className="text-slate-500 hover:text-indigo-600 transition-all duration-200 font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight" href="#">Mentors</a>
            </div>
          </div>
          <div className="flex items-center gap-md">
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all active:scale-95">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all active:scale-95">
              <span className="material-symbols-outlined">settings</span>
            </button>
            <div className="flex items-center gap-sm ml-sm pl-md border-l border-slate-200">
              <img alt="Ahmed Profile" className="w-8 h-8 rounded-full border-2 border-indigo-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCix3xmWlXZImKyM0UzPfzSZTgWtZ5oWynFIpYPwjxClXN6h2krjG_d4qeNIX5lKuMbbeu3NTkPKU1MiLsq5Mqf6RgdJdKt0vU6bYOoyC5GGOpv-q96hYHYA3uJy6WA7SyEbJMrwsMvQEIPimNtOdaM_lDHJEfn_j3f11I8sNz7lMeQYpeo_wXa9Wiww69cCWtXi_V7mAYXAFDE4BG84HDVIZ6dCq8kZXd_4jAyEE6rPQmipgvv36gh1SQs6wmWqk2HLsCZobDodsO6" />
              <div className="hidden lg:block">
                <p className="font-['Plus_Jakarta_Sans'] text-[13px] font-semibold text-on-surface">Ahmed</p>
                <p className="font-['Plus_Jakarta_Sans'] text-[11px] text-slate-500">Cloud &amp; DevOps</p>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <main className="pt-xxxl pb-xxl px-lg flex flex-col items-center justify-center min-h-screen max-w-4xl mx-auto">
        {/* Progress Section */}
        <div className="w-full max-w-2xl mb-xxl mt-16">
          <div className="flex justify-between items-center mb-sm">
            <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest">Assessment: Step 1 of 4</span>
            <span className="font-label-caps text-label-caps text-slate-400">25% Complete</span>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-1/4 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.4)]"></div>
          </div>
        </div>

        {/* Question Container */}
        <div className="w-full max-w-3xl text-center mb-xl">
          <div className="inline-flex items-center gap-sm px-md py-xs bg-primary-container/10 rounded-full mb-md">
            <span className="material-symbols-outlined text-primary text-[18px]">psychology</span>
            <span className="font-label-caps text-[11px] text-primary">AI-POWERED EVALUATION</span>
          </div>
          <h1 className="font-h1 text-h1 text-on-background mb-md">Do you have experience with Docker?</h1>
          <p className="font-body-lg text-body-lg text-slate-500 max-w-lg mx-auto">
            Select the option that best describes your hands-on proficiency with containerization technology.
          </p>
        </div>

        {/* Options Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg w-full max-w-4xl mb-xxl">
          {/* Option: No */}
          <button 
            onClick={() => handleSelect('No')}
            className={`group flex flex-col p-lg rounded-xl text-left transition-all duration-300 relative overflow-hidden ${selectedOption === 'No' ? 'bg-white border-2 border-primary shadow-[0_10px_40px_rgba(79,55,138,0.1)] ring-4 ring-primary/5' : 'bg-white border border-outline-variant hover:border-primary hover:shadow-[0_10px_30px_rgba(26,26,46,0.06)]'}`}
          >
            {selectedOption === 'No' && (
              <div className="absolute top-0 right-0 p-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              </div>
            )}
            {selectedOption !== 'No' && (
              <div className="absolute top-0 right-0 p-md opacity-10 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-slate-200 group-hover:text-primary/20 text-xxxl">close</span>
              </div>
            )}
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-md transition-colors ${selectedOption === 'No' ? 'bg-primary/10' : 'bg-slate-50 group-hover:bg-primary/5'}`}>
              <span className={`material-symbols-outlined ${selectedOption === 'No' ? 'text-primary' : 'text-slate-400 group-hover:text-primary'}`}>cancel</span>
            </div>
            <h3 className="font-h3 text-h3 text-on-surface mb-sm">No</h3>
            <p className="font-body-md text-body-md text-slate-500">I have never used Docker or container tools before.</p>
            {selectedOption === 'No' && (
              <div className="mt-xl flex items-center gap-xs">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                <span className="font-label-caps text-[10px] text-primary uppercase">Current Match</span>
              </div>
            )}
          </button>

          {/* Option: Beginner */}
          <button 
            onClick={() => handleSelect('Beginner')}
            className={`group flex flex-col p-lg rounded-xl text-left transition-all duration-300 relative overflow-hidden ${selectedOption === 'Beginner' ? 'bg-white border-2 border-primary shadow-[0_10px_40px_rgba(79,55,138,0.1)] ring-4 ring-primary/5' : 'bg-white border border-outline-variant hover:border-primary hover:shadow-[0_10px_30px_rgba(26,26,46,0.06)]'}`}
          >
            {selectedOption === 'Beginner' && (
              <div className="absolute top-0 right-0 p-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              </div>
            )}
            {selectedOption !== 'Beginner' && (
              <div className="absolute top-0 right-0 p-md opacity-10 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-slate-200 group-hover:text-primary/20 text-xxxl">school</span>
              </div>
            )}
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-md transition-colors ${selectedOption === 'Beginner' ? 'bg-primary/10' : 'bg-slate-50 group-hover:bg-primary/5'}`}>
              <span className={`material-symbols-outlined ${selectedOption === 'Beginner' ? 'text-primary' : 'text-slate-400 group-hover:text-primary'}`}>school</span>
            </div>
            <h3 className="font-h3 text-h3 text-on-surface mb-sm">Beginner</h3>
            <p className="font-body-md text-body-md text-slate-500">I understand the basics and can run simple containers.</p>
            {selectedOption === 'Beginner' && (
              <div className="mt-xl flex items-center gap-xs">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                <span className="font-label-caps text-[10px] text-primary uppercase">Current Match</span>
              </div>
            )}
          </button>

          {/* Option: Yes */}
          <button 
            onClick={() => handleSelect('Yes')}
            className={`group flex flex-col p-lg rounded-xl text-left transition-all duration-300 relative overflow-hidden ${selectedOption === 'Yes' ? 'bg-white border-2 border-primary shadow-[0_10px_40px_rgba(79,55,138,0.1)] ring-4 ring-primary/5' : 'bg-white border border-outline-variant hover:border-primary hover:shadow-[0_10px_30px_rgba(26,26,46,0.06)]'}`}
          >
            {selectedOption === 'Yes' && (
              <div className="absolute top-0 right-0 p-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              </div>
            )}
            {selectedOption !== 'Yes' && (
              <div className="absolute top-0 right-0 p-md opacity-10 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-slate-200 group-hover:text-primary/20 text-xxxl">terminal</span>
              </div>
            )}
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-md transition-colors ${selectedOption === 'Yes' ? 'bg-primary/10' : 'bg-slate-50 group-hover:bg-primary/5'}`}>
              <span className={`material-symbols-outlined ${selectedOption === 'Yes' ? 'text-primary' : 'text-slate-400 group-hover:text-primary'}`}>verified</span>
            </div>
            <h3 className="font-h3 text-h3 text-on-surface mb-sm">Yes</h3>
            <p className="font-body-md text-body-md text-slate-500">I use it professionally to build, ship, and run apps.</p>
            {selectedOption === 'Yes' && (
              <div className="mt-xl flex items-center gap-xs">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                <span className="font-label-caps text-[10px] text-primary uppercase">Current Match</span>
              </div>
            )}
          </button>
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-lg w-full max-w-2xl justify-between border-t border-slate-100 pt-xl">
          <button 
            onClick={handleBack}
            className="flex items-center gap-sm px-xl py-md rounded-lg font-['Plus_Jakarta_Sans'] font-semibold text-slate-500 hover:text-primary hover:bg-slate-50 transition-all"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Back
          </button>
          <div className="flex gap-md">
            <button 
              onClick={handleContinue}
              className="px-xl py-md rounded-lg font-['Plus_Jakarta_Sans'] font-semibold text-slate-400 hover:text-slate-600 transition-all"
            >
              Skip for now
            </button>
            <button 
              onClick={handleContinue}
              className="flex items-center gap-sm px-xxl py-md rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-['Plus_Jakarta_Sans'] font-semibold shadow-lg shadow-primary/20 hover:brightness-110 active:scale-95 transition-all"
            >
              Continue
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Career Insight Toast (AI Accent) */}
        <div className="mt-xxxl bg-white/70 backdrop-blur-md p-md rounded-xl flex items-center gap-md max-w-lg border border-primary/20 shadow-sm">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center shadow-md">
            <span className="material-symbols-outlined text-white text-[20px]">auto_awesome</span>
          </div>
          <div>
            <p className="font-label-caps text-[11px] text-primary uppercase">Ahmed's Career Path Context</p>
            <p className="font-body-md text-slate-600 italic">"Docker is a critical skill for 84% of Cloud &amp; DevOps roles in your target companies."</p>
          </div>
        </div>
      </main>

      {/* Decorative AI Sparkles */}
      <div className="fixed top-24 left-12 w-24 h-24 bg-violet-200/20 blur-3xl rounded-full -z-10"></div>
      <div className="fixed bottom-12 right-12 w-48 h-48 bg-blue-200/20 blur-3xl rounded-full -z-10"></div>
    </div>
  );
};

export default SkillAssessment;
