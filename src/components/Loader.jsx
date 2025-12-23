import React from 'react';

const Loader = () => (
  <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-[100]">
    <div className="relative flex items-center justify-center">
      <div className="absolute w-24 h-24 bg-blue-100 rounded-full animate-ping"></div>
      <div className="relative bg-blue-600 p-5 rounded-2xl shadow-xl">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
    </div>
    <h2 className="mt-8 text-blue-900 font-bold text-xl tracking-wide animate-pulse uppercase">
      MediCheck Clinic
    </h2>
    <p className="text-slate-400 mt-2 text-sm font-medium">System Loading...</p>
  </div>
);

export default Loader;