import React from 'react';

const ResultCard = ({ data, onReset }) => {
  // WhatsApp Message Formatting
  const phoneNumber = "923001234567"; // Replace with real doctor number
  const message = `Hi MediCheck, I used your symptom checker. 
- Issue: ${data.issue}
- Duration: ${data.duration}
- Severity: ${data.severity}
Please book my appointment.`;

  const waLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="text-center animate-in fade-in zoom-in duration-500">
      <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      
      <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Checkup Recommended</h2>
      <p className="text-slate-500 mb-8 max-w-xs mx-auto">
        Your symptoms suggest a <b>{data.severity.toLowerCase()}</b> case of <b>{data.issue}</b>. 
        You should consult our specialist within 24 hours.
      </p>
      
      <div className="space-y-4">
        <a 
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-5 px-6 rounded-2xl transition-all transform hover:scale-[1.02] shadow-xl shadow-green-200"
        >
          <span className="text-lg">Book Appointment via WhatsApp</span>
        </a>
        
        <button 
          onClick={onReset}
          className="w-full py-4 text-slate-400 font-medium hover:text-blue-600 transition underline underline-offset-4"
        >
          Retake Assessment
        </button>
      </div>
    </div>
  );
};

export default ResultCard;