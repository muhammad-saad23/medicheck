import React from 'react';

const ResultCard = ({ data, onReset }) => {
  const phoneNumber = "923001234567"; // Clinic ka real number yahan likhein
  const message = `Assalam-o-Alaikum Clinic, 
Main ne website par checkup kiya hai.
- Masla: ${data.issue}
- Kab se hai: ${data.duration}
- Takleef: ${data.severity}
Kindly mujhe appointment ka bata dein.`;

  const waLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="text-center py-4">
      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="text-3xl font-black text-slate-800 mb-3">Report Tayar Hai!</h2>
      <p className="text-slate-500 mb-8 leading-relaxed">
        Aapki di gayi maloomat ke mutabiq aap ko foran consult karna chahiye. Appointment ke liye button dabayein.
      </p>
      
      <a href={waLink} target="_blank" rel="noreferrer" 
         className="flex items-center justify-center w-full bg-[#2570d3] hover:bg-[#20ba5a] text-white font-bold py-5 px-6 rounded-2xl transition-all shadow-xl shadow-green-200 text-lg">
         Continue → WhatsApp Appointment
      </a>
      
      <button onClick={onReset} className="mt-6 text-sm text-slate-400 hover:text-blue-600 transition underline font-medium">
        Dubara check karein
      </button>
    </div>
  );
};

export default ResultCard;