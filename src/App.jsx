import React, { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import SymptomChecker from './components/SymptomChecker';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-slate-50 relative font-sans overflow-x-hidden">
      {/* Background: Solid Gradient for better visibility */}
      <div className="absolute top-0 left-0 w-full h-[450px] bg-gradient-to-b from-blue-700 to-blue-900 shadow-lg"></div>
      
      {/* Navbar ko top pe rakha hai */}
      <Navbar />

      <main className="relative z-10 container mx-auto px-4 py-6">
        <header className="text-center mb-8">
          <span className="inline-block bg-white/20 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase border border-white/20">
            Clinic Pre-Check System
          </span>
          
          {/* Text color forced to white for contrast */}
          <h1 className="text-white text-3xl md:text-5xl font-black mt-6 mb-3 tracking-tight leading-tight">
            Tabiyat theek nahi <br className="hidden md:block"/> lag rahi?
          </h1>
          
          <p className="text-blue-50 text-base md:text-lg max-w-lg mx-auto opacity-90 leading-relaxed px-4">
            Apni problem select karein aur clinic se <b>WhatsApp</b> par appointment hasil karein.
          </p>
        </header>

        {/* Checker Box */}
        <section className="flex justify-center items-start">
          <SymptomChecker />
        </section>

        <footer className="mt-12 text-center text-slate-400 pb-10">
          <p className="text-sm font-semibold uppercase tracking-wider">© 2025 MediCheck Clinic</p>
        
        </footer>
      </main>
    </div>
  );
}

export default App;