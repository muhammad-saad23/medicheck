import React, { useState } from 'react';
import ResultCard from './ResultCard';

const SymptomChecker = () => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ issue: '', duration: '', severity: '' });

  const nextStep = (key, value) => {
    setData({ ...data, [key]: value });
    setStep(step + 1);
  };

  return (
    <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-white/50 p-6 md:p-10 transition-all duration-500">
      {/* Step Progress Bar Inside Box */}
      <div className="flex gap-2 mb-8">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className={`h-1.5 flex-1 rounded-full ${step >= s ? 'bg-blue-600' : 'bg-blue-100'}`} />
        ))}
      </div>

      {step === 1 && (
        <div className="animate-fadeIn">
          <h2 className="text-xl md:text-2xl font-black text-slate-800 mb-2">Aap ko kis qisam ka masla hai?</h2>
          <p className="text-slate-400 text-sm mb-6">Neeche diye gaye options mein se select karein:</p>
          <div className="space-y-3">
            {[
              { id: '1', label: 'Joints / Ghutno ka dard' },
              { id: '2', label: 'Skin ya allergy problem' },
              { id: '3', label: 'Dental / Daant ka masla' },
              { id: '4', label: 'Bukhar, flu ya weakness' }
            ].map((item) => (
              <button 
                key={item.id} 
                onClick={() => nextStep('issue', item.label)}
                className="w-full p-4 text-left border-2 border-slate-50 rounded-2xl hover:border-blue-500 hover:bg-blue-50 transition-all font-bold text-slate-700 flex justify-between items-center group"
              >
                {item.label}
                <span className="text-blue-300 group-hover:translate-x-1 transition-transform">→</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Steps 2 and 3 follow same logic as before but with p-4 padding... */}
      {step === 2 && (
         <div className="animate-fadeIn">
            <h2 className="text-xl md:text-2xl font-black text-slate-800 mb-6">Yeh masla kab se hai?</h2>
            <div className="space-y-3">
               {['Aaj se', '2-3 Din se', '1 Hafte se zyada'].map((time) => (
                  <button key={time} onClick={() => nextStep('duration', time)} className="w-full p-4 text-left border-2 border-slate-50 rounded-2xl hover:border-blue-500 hover:bg-blue-50 transition-all font-bold text-slate-700">
                     {time}
                  </button>
               ))}
            </div>
         </div>
      )}

      {step === 3 && (
         <div className="animate-fadeIn text-center">
            <h2 className="text-xl md:text-2xl font-black text-slate-800 mb-2">Takleef kitni zyada hai?</h2>
            <p className="text-slate-400 text-sm mb-8">Hamein sahi condition batayein</p>
            <div className="grid grid-cols-2 gap-4">
               {['Mild', 'Severe'].map((lvl) => (
                  <button key={lvl} onClick={() => nextStep('severity', lvl)} className="p-6 border-2 border-slate-50 rounded-2xl hover:border-blue-500 hover:bg-blue-50 transition-all font-black text-slate-700">
                     {lvl}
                  </button>
               ))}
            </div>
         </div>
      )}

      {step === 4 && <ResultCard data={data} onReset={() => setStep(1)} />}
    </div>
  );
};

export default SymptomChecker;