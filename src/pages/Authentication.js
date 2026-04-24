import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Authentication = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/domain');
  };

  return (
    <div className="bg-[#F5F7FA] min-h-screen flex items-center justify-center font-body-md text-on-background selection:bg-primary-fixed-dim">
      <div className="relative w-full max-w-[480px] px-lg py-xxl">
        {/* Branding Header */}
        <div className="text-center mb-xl">
          <div className="inline-flex items-center gap-xs mb-sm">
            <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            <span className="text-xl font-black bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent font-h2">KarierAI</span>
          </div>
          <h1 className="font-h2 text-h2 text-on-surface">Accelerate your path</h1>
          <p className="font-body-md text-outline mt-xs">Log in to continue your career journey.</p>
        </div>
        
        {/* Auth Card */}
        <div className="bg-white rounded-xl border border-outline-variant glass-glow overflow-hidden shadow-[0px_10px_30px_rgba(26,26,46,0.04),0px_20px_40px_rgba(124,58,237,0.05)]">
          {/* Tabs */}
          <div className="flex border-b border-outline-variant">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-md font-label-caps transition-all ${isLogin ? 'text-primary border-b-2 border-primary' : 'text-outline hover:text-on-surface'}`}
            >
              SIGN IN
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-md font-label-caps transition-all ${!isLogin ? 'text-primary border-b-2 border-primary' : 'text-outline hover:text-on-surface'}`}
            >
              REGISTER
            </button>
          </div>
          
          {/* Form Content */}
          <div className="p-xl space-y-lg">
            <form className="space-y-md" onSubmit={handleSubmit}>
              {/* Full Name Field (Optional for Sign In, shown for visual context) */}
              {!isLogin && (
                <div className="space-y-xs">
                  <label className="font-label-caps text-on-surface-variant block uppercase text-[10px]">Full Name</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">person</span>
                    <input className="w-full pl-10 pr-md py-[10px] rounded-lg border border-outline-variant bg-white text-body-md focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" placeholder="Ahmed" type="text" required />
                  </div>
                </div>
              )}
              
              {/* Email Field */}
              <div className="space-y-xs">
                <label className="font-label-caps text-on-surface-variant block uppercase text-[10px]">Email Address</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">mail</span>
                  <input className="w-full pl-10 pr-md py-[10px] rounded-lg border border-outline-variant bg-white text-body-md focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" placeholder="name@company.com" type="email" required />
                </div>
              </div>
              
              {/* Password Field */}
              <div className="space-y-xs">
                <div className="flex justify-between items-center">
                  <label className="font-label-caps text-on-surface-variant block uppercase text-[10px]">Password</label>
                  {isLogin && <a className="text-[11px] font-semibold text-primary hover:underline" href="#forgot">Forgot password?</a>}
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">lock</span>
                  <input className="w-full pl-10 pr-md py-[10px] rounded-lg border border-outline-variant bg-white text-body-md focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" placeholder="••••••••" type="password" required />
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline text-[20px] cursor-pointer hover:text-primary">visibility_off</span>
                </div>
              </div>
              
              {/* CTA Button */}
              <button 
                className="w-full bg-gradient-to-r from-violet-600 to-blue-500 hover:brightness-110 shadow-[0_0_20px_rgba(124,58,237,0.3)] text-white font-label-caps py-md rounded-lg transition-all duration-200 mt-sm flex items-center justify-center gap-sm" 
                type="submit"
              >
                {isLogin ? 'SIGN IN' : 'REGISTER'}
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </form>
            
            {/* Divider */}
            <div className="relative flex items-center py-sm">
              <div className="flex-grow border-t border-outline-variant"></div>
              <span className="flex-shrink mx-4 text-outline font-label-caps text-[10px]">OR CONTINUE WITH</span>
              <div className="flex-grow border-t border-outline-variant"></div>
            </div>
            
            {/* Secondary Social Auth */}
            <div className="grid grid-cols-1 gap-md">
              <button className="w-full flex items-center justify-center gap-sm bg-white border border-outline-variant py-[10px] rounded-lg hover:bg-surface-container-low transition-all group">
                <img alt="Google Logo" className="w-5 h-5 group-hover:scale-110 transition-transform" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_EfNntE49-q2Wvhc1X5mmjLkm5W8Y92cmKEdZK5VOHRg1xoRleHQJG8j1ZGVUPun4R6jRTIQwEeqxC216DWTbcTD40vgiwbacI-o9pC03fHFfgMpYjOVT2YJNEInEirY8-0fk5S10UcBei9u8NMi2v77tQqRGA-hw8I2UORfQY4Zi97-475R68FFevHZAUa0Pb6M0ZYoGxK82K0zoOd1LDIfFIPWK41t8konMB_ABoZqPOAnoy74YXGZZPeWcEYKcJc99aqQpnBH6"/>
                <span className="font-label-caps text-on-surface">GOOGLE</span>
              </button>
            </div>
          </div>
          
          {/* Footer */}
          <div className="bg-surface-container-low p-md text-center border-t border-outline-variant">
            <p className="text-[12px] text-outline">
              By continuing, you agree to KarierAI's 
              <a className="text-primary-container font-semibold hover:underline ml-1" href="#terms">Terms of Service</a> 
              {' '}and{' '}
              <a className="text-primary-container font-semibold hover:underline" href="#privacy">Privacy Policy</a>.
            </p>
          </div>
        </div>
        
        {/* Decorative Subtle Background Elements */}
        <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full z-[-1]"></div>
        <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-tertiary-container/5 blur-[120px] rounded-full z-[-1]"></div>
      </div>
    </div>
  );
};

export default Authentication;
