import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DomainSelection = () => {
  const navigate = useNavigate();
  const [selectedDomain, setSelectedDomain] = useState('IT & Software');

  const handleSelectDomain = (domain) => {
    setSelectedDomain(domain);
  };

  const handleContinue = () => {
    navigate('/specialization');
  };

  return (
    <div className="bg-surface-container-lowest font-body-md text-on-surface min-h-screen">
      {/* Top Navigation (Shell Implementation) */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-between px-8 h-16 w-full">
          <div className="flex items-center gap-8">
            <span className="text-xl font-black bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent">KarierAI</span>
            <nav className="hidden md:flex gap-6">
              {/* Standard Nav Links suppressed for this specific transactional onboarding screen as per Shell Visibility Rules */}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-50 transition-all rounded-full">
              <span className="material-symbols-outlined">help_outline</span>
            </button>
            <div className="h-8 w-8 rounded-full bg-surface-container-high flex items-center justify-center border border-outline-variant overflow-hidden">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_D7I6rma044jsw7iSP4QnsDR2JYQDQWb_9S7N4_UOFENJONVtleZ5b3-9HVOuTxEDpC01qK_fqKi7ZmEHYQtocrqo_KZRc1siXCK7DwLZi4WMWAzeunIa-0G2uHaRQ4_cSBDJrfKyOwdeXiJdu9UC1ujT1H49HAbPlK9hTzQs5yY7SncrZBfGL5CmWceLDRhsyFbG4AhyGacFrR0fAjckbVQ3hp5WBZl04InrHyYCEjtE09dugX2UGkGvtsiFW-lN_JwJoBnANwFY"/>
            </div>
          </div>
        </div>
      </header>
      
      <main className="min-h-screen pt-32 pb-20 px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16 space-y-4">
            <h1 className="font-h1 text-h1 text-on-background tracking-tight">Select Your Domain</h1>
            <p className="font-body-lg text-body-lg text-outline max-w-lg mx-auto">Choose the industry you want to excel in. We'll tailor your AI-driven career roadmap based on your choice.</p>
          </div>
          
          {/* Bento Grid Layout for Domains */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            
            {/* IT Domain */}
            <button 
              onClick={() => handleSelectDomain('IT & Software')}
              className={`group relative flex flex-col p-8 rounded-xl transition-all duration-300 text-left ${selectedDomain === 'IT & Software' ? 'bg-gradient-to-br from-primary/5 to-primary-container/10 border-2 border-primary shadow-[0_0_40px_rgba(124,58,237,0.15)]' : 'bg-white border border-outline-variant hover:border-primary/50 hover:shadow-xl'}`}
            >
              {selectedDomain === 'IT & Software' && (
                <div className="absolute top-4 right-4 h-6 w-6 rounded-full bg-primary flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                </div>
              )}
              <div className={`h-14 w-14 rounded-lg flex items-center justify-center mb-6 transition-colors ${selectedDomain === 'IT & Software' ? 'bg-white shadow-sm' : 'bg-surface-container group-hover:bg-primary/5'}`}>
                <span className={`material-symbols-outlined text-3xl transition-colors ${selectedDomain === 'IT & Software' ? 'text-primary' : 'text-outline group-hover:text-primary'}`}>terminal</span>
              </div>
              <h3 className="font-h3 text-h3 text-on-background mb-2">IT &amp; Software</h3>
              <p className="font-body-md text-body-md text-outline">Cloud architecture, DevOps, AI engineering, and full-stack development.</p>
              <div className={`mt-6 flex items-center font-semibold text-sm transition-all ${selectedDomain === 'IT & Software' ? 'text-primary group-hover:gap-2' : 'text-outline group-hover:text-primary opacity-0 group-hover:opacity-100'}`}>
                {selectedDomain === 'IT & Software' ? 'Selected' : 'Select'} <span className="material-symbols-outlined ml-1">arrow_forward</span>
              </div>
            </button>

            {/* Business Domain */}
            <button 
              onClick={() => handleSelectDomain('Business & Finance')}
              className={`group relative flex flex-col p-8 rounded-xl transition-all duration-300 text-left ${selectedDomain === 'Business & Finance' ? 'bg-gradient-to-br from-primary/5 to-primary-container/10 border-2 border-primary shadow-[0_0_40px_rgba(124,58,237,0.15)]' : 'bg-white border border-outline-variant hover:border-primary/50 hover:shadow-xl'}`}
            >
              {selectedDomain === 'Business & Finance' && (
                <div className="absolute top-4 right-4 h-6 w-6 rounded-full bg-primary flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                </div>
              )}
              <div className={`h-14 w-14 rounded-lg flex items-center justify-center mb-6 transition-colors ${selectedDomain === 'Business & Finance' ? 'bg-white shadow-sm' : 'bg-surface-container group-hover:bg-primary/5'}`}>
                <span className={`material-symbols-outlined text-3xl transition-colors ${selectedDomain === 'Business & Finance' ? 'text-primary' : 'text-outline group-hover:text-primary'}`}>insights</span>
              </div>
              <h3 className="font-h3 text-h3 text-on-background mb-2">Business &amp; Finance</h3>
              <p className="font-body-md text-body-md text-outline">Product management, data analytics, consulting, and strategic operations.</p>
              <div className={`mt-6 flex items-center font-semibold text-sm transition-all ${selectedDomain === 'Business & Finance' ? 'text-primary group-hover:gap-2' : 'text-outline group-hover:text-primary opacity-0 group-hover:opacity-100'}`}>
                {selectedDomain === 'Business & Finance' ? 'Selected' : 'Select'} <span className="material-symbols-outlined ml-1">arrow_forward</span>
              </div>
            </button>

            {/* Creative & Design Domain */}
            <button 
              onClick={() => handleSelectDomain('Creative & Design')}
              className={`group relative flex flex-col p-8 rounded-xl transition-all duration-300 text-left ${selectedDomain === 'Creative & Design' ? 'bg-gradient-to-br from-primary/5 to-primary-container/10 border-2 border-primary shadow-[0_0_40px_rgba(124,58,237,0.15)]' : 'bg-white border border-outline-variant hover:border-primary/50 hover:shadow-xl'}`}
            >
              {selectedDomain === 'Creative & Design' && (
                <div className="absolute top-4 right-4 h-6 w-6 rounded-full bg-primary flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                </div>
              )}
              <div className={`h-14 w-14 rounded-lg flex items-center justify-center mb-6 transition-colors ${selectedDomain === 'Creative & Design' ? 'bg-white shadow-sm' : 'bg-surface-container group-hover:bg-primary/5'}`}>
                <span className={`material-symbols-outlined text-3xl transition-colors ${selectedDomain === 'Creative & Design' ? 'text-primary' : 'text-outline group-hover:text-primary'}`}>palette</span>
              </div>
              <h3 className="font-h3 text-h3 text-on-background mb-2">Creative &amp; Design</h3>
              <p className="font-body-md text-body-md text-outline">UI/UX design, motion graphics, creative direction, and digital branding.</p>
              <div className={`mt-6 flex items-center font-semibold text-sm transition-all ${selectedDomain === 'Creative & Design' ? 'text-primary group-hover:gap-2' : 'text-outline group-hover:text-primary opacity-0 group-hover:opacity-100'}`}>
                {selectedDomain === 'Creative & Design' ? 'Selected' : 'Select'} <span className="material-symbols-outlined ml-1">arrow_forward</span>
              </div>
            </button>

            {/* Healthcare Domain */}
            <button 
              onClick={() => handleSelectDomain('Healthcare')}
              className={`group relative flex flex-col p-8 rounded-xl transition-all duration-300 text-left ${selectedDomain === 'Healthcare' ? 'bg-gradient-to-br from-primary/5 to-primary-container/10 border-2 border-primary shadow-[0_0_40px_rgba(124,58,237,0.15)]' : 'bg-white border border-outline-variant hover:border-primary/50 hover:shadow-xl'}`}
            >
              {selectedDomain === 'Healthcare' && (
                <div className="absolute top-4 right-4 h-6 w-6 rounded-full bg-primary flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                </div>
              )}
              <div className={`h-14 w-14 rounded-lg flex items-center justify-center mb-6 transition-colors ${selectedDomain === 'Healthcare' ? 'bg-white shadow-sm' : 'bg-surface-container group-hover:bg-primary/5'}`}>
                <span className={`material-symbols-outlined text-3xl transition-colors ${selectedDomain === 'Healthcare' ? 'text-primary' : 'text-outline group-hover:text-primary'}`}>health_and_safety</span>
              </div>
              <h3 className="font-h3 text-h3 text-on-background mb-2">Healthcare</h3>
              <p className="font-body-md text-body-md text-outline">Medical informatics, telehealth administration, and research technology.</p>
              <div className={`mt-6 flex items-center font-semibold text-sm transition-all ${selectedDomain === 'Healthcare' ? 'text-primary group-hover:gap-2' : 'text-outline group-hover:text-primary opacity-0 group-hover:opacity-100'}`}>
                {selectedDomain === 'Healthcare' ? 'Selected' : 'Select'} <span className="material-symbols-outlined ml-1">arrow_forward</span>
              </div>
            </button>

            {/* Law & Admin Domain */}
            <button 
              onClick={() => handleSelectDomain('Law & Administration')}
              className={`group relative flex flex-col p-8 rounded-xl transition-all duration-300 text-left ${selectedDomain === 'Law & Administration' ? 'bg-gradient-to-br from-primary/5 to-primary-container/10 border-2 border-primary shadow-[0_0_40px_rgba(124,58,237,0.15)]' : 'bg-white border border-outline-variant hover:border-primary/50 hover:shadow-xl'}`}
            >
              {selectedDomain === 'Law & Administration' && (
                <div className="absolute top-4 right-4 h-6 w-6 rounded-full bg-primary flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                </div>
              )}
              <div className={`h-14 w-14 rounded-lg flex items-center justify-center mb-6 transition-colors ${selectedDomain === 'Law & Administration' ? 'bg-white shadow-sm' : 'bg-surface-container group-hover:bg-primary/5'}`}>
                <span className={`material-symbols-outlined text-3xl transition-colors ${selectedDomain === 'Law & Administration' ? 'text-primary' : 'text-outline group-hover:text-primary'}`}>gavel</span>
              </div>
              <h3 className="font-h3 text-h3 text-on-background mb-2">Law &amp; Administration</h3>
              <p className="font-body-md text-body-md text-outline">Legal tech, corporate governance, and complex administrative systems.</p>
              <div className={`mt-6 flex items-center font-semibold text-sm transition-all ${selectedDomain === 'Law & Administration' ? 'text-primary group-hover:gap-2' : 'text-outline group-hover:text-primary opacity-0 group-hover:opacity-100'}`}>
                {selectedDomain === 'Law & Administration' ? 'Selected' : 'Select'} <span className="material-symbols-outlined ml-1">arrow_forward</span>
              </div>
            </button>

            {/* Engineering Domain */}
            <button 
              onClick={() => handleSelectDomain('Engineering')}
              className={`group relative flex flex-col p-8 rounded-xl transition-all duration-300 text-left ${selectedDomain === 'Engineering' ? 'bg-gradient-to-br from-primary/5 to-primary-container/10 border-2 border-primary shadow-[0_0_40px_rgba(124,58,237,0.15)]' : 'bg-white border border-outline-variant hover:border-primary/50 hover:shadow-xl'}`}
            >
              {selectedDomain === 'Engineering' && (
                <div className="absolute top-4 right-4 h-6 w-6 rounded-full bg-primary flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                </div>
              )}
              <div className={`h-14 w-14 rounded-lg flex items-center justify-center mb-6 transition-colors ${selectedDomain === 'Engineering' ? 'bg-white shadow-sm' : 'bg-surface-container group-hover:bg-primary/5'}`}>
                <span className={`material-symbols-outlined text-3xl transition-colors ${selectedDomain === 'Engineering' ? 'text-primary' : 'text-outline group-hover:text-primary'}`}>engineering</span>
              </div>
              <h3 className="font-h3 text-h3 text-on-background mb-2">Engineering</h3>
              <p className="font-body-md text-body-md text-outline">Aerospace, sustainable energy systems, and robotics architecture.</p>
              <div className={`mt-6 flex items-center font-semibold text-sm transition-all ${selectedDomain === 'Engineering' ? 'text-primary group-hover:gap-2' : 'text-outline group-hover:text-primary opacity-0 group-hover:opacity-100'}`}>
                {selectedDomain === 'Engineering' ? 'Selected' : 'Select'} <span className="material-symbols-outlined ml-1">arrow_forward</span>
              </div>
            </button>

          </div>
          
          {/* AI Insight Panel */}
          <div className="mt-16 p-8 rounded-2xl border border-primary/10 bg-white/80 backdrop-blur-md flex flex-col md:flex-row items-center gap-8 shadow-sm">
            <div className="flex-shrink-0 h-16 w-16 bg-gradient-to-tr from-violet-600 to-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-violet-200">
              <span className="material-symbols-outlined text-white text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            </div>
            <div className="flex-grow">
              <h4 className="font-h3 text-h3 text-on-background mb-1">AI Recommendation</h4>
              <p className="font-body-md text-body-md text-outline">Based on your recent search history and professional profile, the <strong>{selectedDomain}</strong> domain offers the highest growth potential for your current skill set.</p>
            </div>
            <button 
              onClick={handleContinue}
              className="flex-shrink-0 px-8 py-3 bg-gradient-to-r from-violet-600 to-blue-500 text-white rounded-lg font-semibold hover:brightness-110 hover:shadow-[0_4px_20px_rgba(124,58,237,0.3)] transition-all active:scale-95"
            >
              Continue with IT
            </button>
          </div>
        </div>
      </main>
      
      {/* Footer Decorative Element */}
      <footer className="fixed bottom-0 w-full p-8 flex justify-center pointer-events-none">
        <div className="w-1/2 h-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent opacity-50"></div>
      </footer>
      
      {/* Background Accents */}
      <div className="fixed top-0 right-0 z-0 w-1/2 h-full opacity-20 pointer-events-none overflow-hidden mix-blend-multiply">
        <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-primary-container rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] left-[-20%] w-[600px] h-[600px] bg-secondary-container rounded-full blur-[100px]"></div>
      </div>
    </div>
  );
};

export default DomainSelection;
