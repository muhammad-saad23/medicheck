import React from 'react';

const Navbar = () => {
  return (
    <nav className="w-full py-5 px-6 flex justify-between items-center max-w-6xl mx-auto relative z-10">
      <div className="flex items-center space-x-2">
        <div className="bg-white p-2 rounded-xl shadow-lg flex items-center justify-center">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <span className="text-white font-bold text-2xl tracking-tight">MediCheck</span>
      </div>
      
      <div className="hidden md:flex space-x-6 text-blue-50 font-medium">
        <button className="hover:text-white transition">How it works</button>
        <button className="hover:text-white transition">Privacy</button>
        <button className="bg-blue-500/30 backdrop-blur-md px-5 py-2 rounded-full border border-blue-400/30 hover:bg-blue-500/50 transition">
          Emergency: 1122
        </button>
      </div>
    </nav>
  );
};

export default Navbar;