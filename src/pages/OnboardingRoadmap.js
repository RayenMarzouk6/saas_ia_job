import React from 'react';
import { useNavigate } from 'react-router-dom';

const OnboardingRoadmap = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white font-body-md text-on-surface min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-primary-fixed-dim/20 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-secondary-container/30 rounded-full blur-[120px]"></div>
      </div>
      
      <main className="relative z-10 w-full max-w-[1200px] px-lg flex flex-col items-center text-center">
        <div className="mb-xxl w-full max-w-2xl mx-auto flex flex-col items-center">
          <div className="relative w-full aspect-[4/3] max-h-[400px] mb-xl roadmap-glow">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                
                <div className="bg-white/70 backdrop-blur-md border border-gray-200/50 p-6 rounded-xl flex flex-col items-center gap-4 transform -rotate-2 hover:rotate-0 transition-all duration-500 hover:scale-105 shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
                  </div>
                  <h4 className="font-h3 text-body-lg text-on-surface">Skill Analysis</h4>
                  <div className="h-1 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-full"></div>
                  </div>
                </div>
                
                <div className="bg-white/70 backdrop-blur-md border border-primary/20 p-6 rounded-xl flex flex-col items-center gap-4 transform translate-y-8 z-10 scale-110 shadow-xl">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center text-white">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                  </div>
                  <h4 className="font-h2 text-h3 text-on-surface">AI Path</h4>
                  <div className="h-1 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-violet-600 to-blue-500 h-full w-[70%]"></div>
                  </div>
                  <span className="text-label-caps text-primary uppercase">Optimizing...</span>
                </div>
                
                <div className="bg-white/70 backdrop-blur-md border border-gray-200/50 p-6 rounded-xl flex flex-col items-center gap-4 transform rotate-2 hover:rotate-0 transition-all duration-500 hover:scale-105 shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>work_outline</span>
                  </div>
                  <h4 className="font-h3 text-body-lg text-on-surface">Job Match</h4>
                  <div className="h-1 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className="bg-secondary h-full w-[20%]"></div>
                  </div>
                </div>
                
              </div>
            </div>
            
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" viewBox="0 0 800 400">
              <path className="text-primary" d="M 150 200 Q 400 100 650 200" fill="none" stroke="currentColor" strokeDasharray="8 8" strokeWidth="2"></path>
            </svg>
          </div>
          
          <h1 className="font-h1 text-h1 text-on-background mb-md">Your Personal Roadmap</h1>
          <p className="font-body-lg text-body-lg text-outline max-w-md mx-auto">
            Step-by-step guidance tailored to your career goals. 
            Our AI analyzes thousands of career paths to find yours.
          </p>
        </div>
        
        <div className="flex flex-col items-center gap-xl w-full">
          <button 
            onClick={() => navigate('/auth')}
            className="px-xxxl py-md bg-gradient-to-r from-violet-600 to-blue-500 text-white font-h2 text-body-lg rounded-lg shadow-[0_10px_20px_rgba(124,58,237,0.3)] hover:brightness-110 active:scale-95 transition-all duration-200"
          >
            Get Started
          </button>
          <div className="flex items-center gap-sm">
            <div className="w-2 h-2 rounded-full bg-surface-container-highest transition-all duration-300"></div>
            <div className="w-2 h-2 rounded-full bg-surface-container-highest transition-all duration-300"></div>
            <div className="w-8 h-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-500 transition-all duration-300"></div>
          </div>
        </div>
        
        <div className="mt-xxl flex items-center gap-sm bg-white/70 backdrop-blur-md border border-gray-200/50 px-md py-sm rounded-full">
          <div className="flex -space-x-2">
            <img alt="User 1" className="w-6 h-6 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7pYFp0XjbrhyCODllswMzmwTNnA5sWMC4_6qo_waxk80Wo2ZTZxs2QzyjwAHB24iqmKB4oSsjrKtartmBegRKnt5oxaRrYuDbtnuWrvnQudJvPmrycy2YjTkEf3CX0mFUawIcsKqTDphsBeEVsrTObUpk0G7gb_pLinlwBRqL_08eHDuxXNQEr-BBrv16ez362cb_z2aQPhlkUydl7JWW-DDqLwQJuB82JapLK7Kat-EBa9CBhlsnnmDOasjbxh7Z1o3SEcc7kFEc"/>
            <img alt="User 2" className="w-6 h-6 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCetvS2CYoPDWknqd3rG7YKTUyUQXKWl9zngzau5w-NsOLxB4TDOZwWyRviiVrEHW8gOeHj-8PkkLYAzrw5H4xiuuoGWrfTsXxUhhkqyl06YB6uoFUeVbmyFqhSCkxn0ZZgwqFC13KgHOYdYHBCaL9MmYJK3X2h2SOufH9uV2jb7cPhjPBJ3_ArtzkfuVxTlYoMv_f7O12H8S_Dptg8q7eXNLKmCE1BxdebbDpROYGIyswhirVmOGp_55iZtfqsPDGYfmqzKOsIryvY"/>
            <img alt="User 3" className="w-6 h-6 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0gMvCK4fUgSdXBB2Lr3b55Q4rx3QZM3OXnZ7Crqd9AE3H2vJaclscKPpnG_efMuMzgk--CtoA_cYrFLlnXzilAEuk7R9DFeja756gmSq1EXZjyv6AWpgKykKaQKSvJHLVgsmXypBP1TVzYjJqM_CCX4DXg9XkKo6_4QT9hEpNT0aO-SupUeGYMO9bBfZv6MBJXG0xYcqlRn8AHlVhfv68u0CXdqOOAwob1AagHUqVEi7VuBXwjffqZQlzZoDx05Vc7OimC9MHbh6C"/>
          </div>
          <span className="font-label-caps text-outline text-[10px]">Joined by 12,000+ experts</span>
        </div>
      </main>
    </div>
  );
};

export default OnboardingRoadmap;
