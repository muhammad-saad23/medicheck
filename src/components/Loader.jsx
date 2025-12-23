import React from 'react';

const Loader = () => (
  <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-50">
    <div className="relative flex items-center justify-center">
      {/* Outer Pulse Rings */}
      <div className="absolute w-24 h-24 bg-blue-100 rounded-full animate-ping"></div>
      {/* The Logo Shape */}
      <div className="relative bg-blue-600 p-4 rounded-2xl shadow-xl">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
    </div>
    <h2 className="mt-6 text-blue-900 font-semibold text-lg tracking-wide animate-pulse">
      MediCheck AI
    </h2>
  </div>
);

export default Loader;