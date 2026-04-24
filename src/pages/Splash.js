import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Automatically redirect to the next screen after 3 seconds
    const timer = setTimeout(() => {
      navigate('/onboarding/discover');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="bg-background font-body-md text-on-background overflow-hidden">
      <main className="relative h-screen w-full mesh-gradient flex items-center justify-center">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 particle-overlay opacity-30"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] glass-glow opacity-60"></div>
        
        {/* Animated Light Orbs */}
        <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-indigo-400/20 blur-[100px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-violet-400/20 blur-[100px] rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Center Content Branding */}
        <div className="relative z-10 flex flex-col items-center gap-lg text-center px-lg">
          {/* Logo Mark */}
          <div className="mb-sm flex items-center justify-center w-24 h-24 bg-white/10 backdrop-blur-2xl rounded-[24px] border border-white/20 shadow-2xl">
            <span className="material-symbols-outlined text-white text-[48px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              auto_awesome
            </span>
          </div>
          
          {/* Brand Typography */}
          <div className="space-y-sm">
            <h1 className="font-h1 text-white text-[48px] tracking-tighter font-extrabold flex items-center gap-xs">
              KarierAI
              <span className="inline-block w-2 h-2 bg-on-tertiary-fixed rounded-full shadow-[0_0_12px_rgba(255,223,147,0.8)] animate-ping"></span>
            </h1>
            <p className="font-body-lg text-white/80 tracking-wide font-medium">
              Future-proof your career with AI
            </p>
          </div>
          
          {/* Loading Indicator */}
          <div className="mt-xxl flex flex-col items-center gap-md">
            <div className="relative w-48 h-1 bg-white/20 rounded-full overflow-hidden">
              <div className="absolute top-0 left-0 h-full w-1/3 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.6)] animate-[ping_2s_ease-in-out_infinite]" style={{ animation: 'progress 2s ease-in-out infinite' }}></div>
            </div>
            <span className="font-label-caps text-white/60 uppercase tracking-[0.2em] text-[10px]">
              Initializing Intelligence
            </span>
          </div>
        </div>
        
        {/* Bottom Footer Navigation Style Hints (Inactive) */}
        <div className="absolute bottom-xxl left-0 w-full flex justify-center gap-xl text-white/40 font-label-caps">
          <span className="flex items-center gap-xs">
            <span className="material-symbols-outlined text-[16px]">verified</span>
            ENTERPRISE READY
          </span>
          <span className="flex items-center gap-xs">
            <span className="material-symbols-outlined text-[16px]">security</span>
            SECURE ACCESS
          </span>
        </div>
        
        {/* Glassmorphic Accents (Bento-style background hints) */}
        <div className="absolute top-12 left-12 w-64 h-32 bg-white/5 border border-white/10 rounded-xl backdrop-blur-md hidden lg:block transform -rotate-6"></div>
        <div className="absolute bottom-12 right-12 w-80 h-40 bg-white/5 border border-white/10 rounded-xl backdrop-blur-md hidden lg:block transform rotate-3"></div>
      </main>
      
      {/* Add a simple style for the progress animation */}
      <style>{`
        @keyframes progress {
          0% { left: -33%; }
          50% { left: 100%; }
          100% { left: -33%; }
        }
      `}</style>
    </div>
  );
};

export default Splash;
