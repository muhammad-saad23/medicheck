import React, { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import SymptomChecker from './components/SymptomChecker';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Artificial delay to show off the cool logo loader
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFF] overflow-x-hidden relative">
      {loading ? (
        <Loader />
      ) : (
        <>
          {/* Modern Background Graphics */}
          <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-br from-blue-700 to-indigo-900 -skew-y-3 origin-top-left -z-0 shadow-2xl"></div>
          
          <Navbar />

          <main className="relative z-10 px-6 pt-10 pb-20">
            <header className="text-center mb-12">
              <span className="bg-blue-400/20 text-blue-100 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase">
                AI Health Assistant
              </span>
              <h1 className="text-white text-4xl md:text-6xl font-black mt-6 mb-4 tracking-tight">
                Feeling Unwell?
              </h1>
              <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto opacity-90">
                Identify your health issues in 30 seconds and connect with verified doctors across Pakistan.
              </p>
            </header>

            <section className="max-w-4xl mx-auto">
              <SymptomChecker />
            </section>

            <footer className="mt-20 text-center text-slate-400 text-sm">
              <p>© 2024 MediCheck Pakistan. All rights reserved.</p>
              <p className="mt-2">Disclaimer: This is for informational purposes and not a substitute for professional medical advice.</p>
            </footer>
          </main>
        </>
      )}
    </div>
  );
}

export default App;