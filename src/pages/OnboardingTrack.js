import React from 'react';
import { useNavigate } from 'react-router-dom';

const OnboardingTrack = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white font-body-md text-on-background min-h-screen flex flex-col items-center justify-center overflow-x-hidden">
      {/* Hero Branding (Top) */}
      <div className="fixed top-xl left-1/2 -translate-x-1/2 z-50">
        <span className="text-xl font-black bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent font-h1">KarierAI</span>
      </div>
      
      <main className="w-full max-w-4xl px-lg flex flex-col items-center text-center z-10">
        {/* Premium Data Visualization Section */}
        <div className="relative w-full max-w-lg aspect-square mb-xxl flex items-center justify-center">
          {/* Background Decorative Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-violet-100 to-blue-50 opacity-40 blur-3xl rounded-full"></div>
          
          {/* Bento-style Data Visualization */}
          <div className="grid grid-cols-6 grid-rows-6 gap-sm w-full h-full p-md relative z-10">
            {/* Main Chart Card */}
            <div className="col-span-4 row-span-4 bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-xl p-lg shadow-[0px_10px_30px_rgba(26,26,46,0.04)] flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="text-left">
                  <p className="font-label-caps text-[12px] text-outline mb-xs">SKILL GROWTH</p>
                  <h3 className="font-h3 text-h3 text-on-surface">+18.4%</h3>
                </div>
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
              </div>
              
              {/* Minimalist Area Chart Representation */}
              <div className="h-24 w-full flex items-end gap-1">
                <div className="flex-1 bg-violet-100 h-12 rounded-t-sm"></div>
                <div className="flex-1 bg-violet-200 h-16 rounded-t-sm"></div>
                <div className="flex-1 bg-violet-300 h-14 rounded-t-sm"></div>
                <div className="flex-1 bg-violet-400 h-20 rounded-t-sm"></div>
                <div className="flex-1 bg-gradient-to-t from-violet-600 to-blue-500 h-24 rounded-t-sm"></div>
              </div>
            </div>
            
            {/* Skill Badge 1 */}
            <div className="col-span-2 row-span-2 bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-xl p-md flex flex-col items-center justify-center shadow-[0px_10px_30px_rgba(26,26,46,0.04)]">
              <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center mb-xs">
                <span className="material-symbols-outlined text-emerald-600 text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>terminal</span>
              </div>
              <p className="font-label-caps text-[10px] text-on-surface">Python</p>
            </div>
            
            {/* Skill Badge 2 */}
            <div className="col-span-2 row-span-2 bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-xl p-md flex flex-col items-center justify-center shadow-[0px_10px_30px_rgba(26,26,46,0.04)]">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mb-xs">
                <span className="material-symbols-outlined text-blue-600 text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>cloud</span>
              </div>
              <p className="font-label-caps text-[10px] text-on-surface">AWS</p>
            </div>
            
            {/* AI Insight Card (Wide) */}
            <div className="col-span-6 row-span-2 bg-gradient-to-r from-violet-600 to-blue-500 rounded-xl p-lg text-white shadow-xl flex items-center gap-lg">
              <div className="p-sm bg-white/20 backdrop-blur-md rounded-lg">
                <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              </div>
              <div className="text-left">
                <p className="font-body-md text-white/90 font-semibold">AI Recommendation</p>
                <p className="text-[12px] text-white/80">Focus on 'Docker' to unlock 12 Senior roles.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Text Content */}
        <div className="space-y-sm mb-xxl max-w-lg">
          <h1 className="font-h1 text-h1 text-on-background">Master New Skills</h1>
          <p className="font-body-lg text-body-lg text-outline">Bridging your skill gaps with precision data.</p>
        </div>
        
        {/* Call to Action Area */}
        <div className="w-full max-w-xs space-y-xl">
          {/* Next Button */}
          <button 
            onClick={() => navigate('/onboarding/roadmap')}
            className="w-full py-md px-xxl rounded-lg bg-gradient-to-r from-violet-600 to-blue-500 text-white font-semibold text-body-lg shadow-[0px_10px_30px_rgba(124,58,237,0.2)] hover:brightness-110 active:scale-95 transition-all duration-200"
          >
            Next
          </button>
          
          {/* Progress Indicators */}
          <div className="flex justify-center items-center gap-sm">
            <div className="h-2 w-2 rounded-full bg-outline-variant transition-all duration-300"></div>
            <div className="h-2 w-8 rounded-full bg-primary transition-all duration-300"></div>
            <div className="h-2 w-2 rounded-full bg-outline-variant transition-all duration-300"></div>
          </div>
        </div>
      </main>
      
      {/* Background Images / Textures (Decorative Only) */}
      <div className="fixed top-0 left-0 z-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-bl from-violet-200/50 to-transparent blur-[120px]"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-blue-200/50 to-transparent blur-[120px]"></div>
      </div>
    </div>
  );
};

export default OnboardingTrack;
