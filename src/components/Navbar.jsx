import React from 'react';

const Navbar = () => {
  return (
    <nav className="relative z-50 w-full max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
      <div className="flex items-center space-x-2 text-white">
        <div className="bg-white p-2 rounded-lg text-blue-700 shadow-md">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        </div>
        <span className="font-bold text-xl tracking-tighter">MediCheck</span>
      </div>
      
      <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20">
        <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
        <span className="text-white text-xs font-bold uppercase tracking-widest">Live Help</span>
      </div>
    </nav>
  );
};

export default Navbar;