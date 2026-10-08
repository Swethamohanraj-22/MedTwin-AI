import React, { useState } from 'react';
import { ShieldAlert, X, Info } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const DisclaimerBanner: React.FC = () => {
  const { user } = useAuth();
  const [minimized, setMinimized] = useState(false);

  // Only show banner in demo mode
  if (!user?.isDemoUser) return null;

  if (minimized) {
    return (
      <div className="bg-[#FFFBEB] border-b border-[#FDE68A] px-4 py-1.5 flex items-center justify-between text-xs text-[#92400E] relative z-40">
        <div className="flex items-center gap-1.5 font-medium">
          <Info className="w-3.5 h-3.5 text-[#92400E] flex-shrink-0" />
          <span>MedTwin AI is a preventive wellness companion, not a clinical diagnostic tool.</span>
        </div>
        <button
          onClick={() => setMinimized(false)}
          className="text-[#0EA5A4] hover:text-[#0D9488] underline text-xs ml-2 cursor-pointer font-semibold"
        >
          View Notice
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFBEB] border-b border-[#FDE68A] px-4 py-2 text-xs flex items-center justify-between relative z-40">
      <div className="flex items-center gap-2 max-w-5xl">
        <div className="p-1 bg-[#FDE68A]/50 rounded-md flex-shrink-0 border border-[#FDE68A]">
          <ShieldAlert className="w-4 h-4 text-[#92400E]" />
        </div>
        <p className="leading-tight text-[#92400E]">
          <strong className="font-semibold">Preventive Wellness Companion:</strong>{' '}
          MedTwin AI helps track personal health routines. It does{' '}
          <strong>not</strong> provide medical diagnoses or clinical treatment. Always consult qualified healthcare providers.
        </p>
      </div>
      <button
        onClick={() => setMinimized(true)}
        className="p-1 text-[#92400E]/60 hover:text-[#92400E] rounded-md hover:bg-[#FDE68A]/40 transition-colors ml-3 cursor-pointer"
        aria-label="Minimize disclaimer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
