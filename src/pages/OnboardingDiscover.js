import React from 'react';
import { useNavigate } from 'react-router-dom';

const OnboardingDiscover = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-surface-container-lowest text-on-surface font-body-md overflow-x-hidden">
      <main className="min-h-screen flex flex-col items-center justify-center px-lg bg-gradient-to-br from-white via-surface-container-low to-secondary-container/10">
        
        {/* Top Branding */}
        <header className="fixed top-0 left-0 w-full p-xl flex justify-center z-50">
          <h1 className="text-xl font-black bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent font-h1">KarierAI</h1>
        </header>

        <div className="w-full max-w-xl flex flex-col items-center text-center space-y-xxl z-10">
          
          {/* Illustration Section */}
          <div className="relative w-72 h-72 flex items-center justify-center">
            {/* Background decorative elements */}
            <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-tertiary-fixed rounded-full blur-xl opacity-50"></div>
            
            {/* Main Illustration Card */}
            <div className="relative bg-white/70 backdrop-blur-md border border-outline-variant/30 rounded-3xl p-xl shadow-[0px_20px_40px_rgba(124,58,237,0.1)] flex items-center justify-center">
              <div className="relative">
                {/* Compass Icon / Path Visualization */}
                <div className="w-40 h-40 rounded-full border-4 border-dashed border-primary/20 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-primary to-primary-container shadow-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-primary text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>explore</span>
                  </div>
                </div>
                
                {/* AI Sparkle Indicators */}
                <div className="absolute -top-2 -right-2 bg-white p-sm rounded-xl shadow-md border border-outline-variant/20 animate-bounce" style={{ animationDuration: '3s' }}>
                  <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                </div>
                <div className="absolute bottom-4 -left-6 bg-white p-sm rounded-xl shadow-md border border-outline-variant/20 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                  <span className="material-symbols-outlined text-tertiary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>insights</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="space-y-md px-md">
            <h2 className="font-h1 text-h1 text-on-background tracking-tight">Discover Your Potential</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mx-auto">
              Let AI analyze your skills and find the perfect career fit. Your roadmap to professional excellence starts here.
            </p>
          </div>
          
          {/* Action Section */}
          <div className="w-full max-w-xs space-y-xl pt-md">
            {/* Primary Action */}
            <button 
              onClick={() => navigate('/onboarding/track')}
              className="w-full py-md px-xl bg-gradient-to-r from-violet-600 to-blue-500 text-on-primary font-h2 text-body-lg rounded-xl shadow-[0_10px_30px_rgba(124,58,237,0.2)] hover:brightness-110 active:scale-95 transition-all duration-200"
            >
              Next
            </button>
            
            {/* Progress Dots */}
            <div className="flex items-center justify-center gap-sm">
              <div className="h-1.5 w-8 rounded-full bg-primary shadow-sm transition-all duration-300"></div>
              <div className="h-1.5 w-1.5 rounded-full bg-outline-variant transition-all duration-300"></div>
              <div className="h-1.5 w-1.5 rounded-full bg-outline-variant transition-all duration-300"></div>
            </div>
          </div>
        </div>

        {/* Background Image/Texture Decoration */}
        <div className="fixed bottom-0 left-0 w-full h-1/4 pointer-events-none opacity-40 z-0">
          <img 
            alt="Decorative background" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuChtdYmXqGyDUWGxrwaUc8EflAt43wuNCmob8DJ1YnJNlQf6_gGK0xQFJApXmVcQQd06wQEBrZG_o07Sq3AgIJenEOr9tfOYAiIGxzuM08JtvHKEOPUyumjGHBpC7Qh5dLoT_mWW3ZtePj0R9oeePQVipwpJ08NCgeCj020uiF3PR_Uj2OFlQRMSo1c9uP3GcJXNW25y686jCoPnVPev030JpLNmfnxRwsC3UI2ITb0iZWCKJaGntpCMYywx0a30SCLp4V9-AbXV3y5"
          />
        </div>

        {/* Floating Badge for Premium Feel */}
        <div className="fixed top-xl right-xl hidden md:flex items-center gap-sm px-md py-xs bg-white/80 border border-outline-variant/30 rounded-full backdrop-blur-sm z-50">
          <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
          <span className="font-label-caps text-label-caps text-primary">AI-POWERED INSIGHTS</span>
        </div>
      </main>
    </div>
  );
};

export default OnboardingDiscover;
