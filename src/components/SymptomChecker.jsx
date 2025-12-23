import React, { useState } from 'react';

const SymptomChecker = () => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ issue: '', duration: '', severity: '' });

  const nextStep = (key, value) => {
    setData({ ...data, [key]: value });
    setStep(step + 1);
  };

  const reset = () => {
    setStep(1);
    setData({ issue: '', duration: '', severity: '' });
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-3xl shadow-2xl shadow-blue-100 border border-blue-50">
      {/* Progress Bar */}
      <div className="w-full bg-blue-50 h-2 rounded-full mb-8">
        <div 
          className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
          style={{ width: `${(step / 4) * 100}%` }}
        ></div>
      </div>

      {step === 1 && (
        <div className="animate-fadeIn">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">What problem are you facing?</h2>
          <div className="grid grid-cols-1 gap-4">
            {['Physical Pain', 'Skin Issue', 'Tooth Problem', 'General Fever'].map((item) => (
              <button 
                key={item}
                onClick={() => nextStep('issue', item)}
                className="p-4 text-left border-2 border-slate-100 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all font-medium text-slate-700"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fadeIn">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Since when?</h2>
          <div className="grid grid-cols-1 gap-4">
            {['Just today', '2-3 Days', 'More than a week'].map((time) => (
              <button 
                key={time}
                onClick={() => nextStep('duration', time)}
                className="p-4 text-left border-2 border-slate-100 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all font-medium text-slate-700"
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="animate-fadeIn">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">How severe is it?</h2>
          <div className="grid grid-cols-2 gap-4">
            {['Mild', 'Severe'].map((lvl) => (
              <button 
                key={lvl}
                onClick={() => nextStep('severity', lvl)}
                className="p-8 text-center border-2 border-slate-100 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all font-bold text-slate-700"
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="text-center animate-fadeIn">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Analysis Complete</h2>
          <p className="text-slate-500 mb-8">Based on your <b>{data.issue}</b> symptoms, we recommend a clinical consultation.</p>
          
          <a 
            href={`https://wa.me/923000000000?text=Hi, I have ${data.issue} for ${data.duration}. It is ${data.severity}. I want to book an appointment.`}
            className="inline-flex items-center justify-center w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-green-200"
          >
            <span className="mr-2">👉 Book via WhatsApp</span>
          </a>
          
          <button onClick={reset} className="mt-6 text-sm text-slate-400 hover:underline">Start over</button>
        </div>
      )}
    </div>
  );
};

export default SymptomChecker;