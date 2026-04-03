import React, { useState } from 'react';
import { ShieldCheck, ArrowLeft, Loader2 } from 'lucide-react';

const VerifyResetCode = ({ onVerified, onBack, email }) => {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API verification
    setTimeout(() => {
      setIsLoading(false);
      onVerified();
    }, 1500);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="text-center mb-8">
        <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <p className="text-sm text-slate-500 font-medium px-4">
          Enter the 6-digit security code sent to <br/>
          <span className="font-bold text-slate-900">{email || "your email"}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-1.5">
          <label className="text-[12px] font-bold ml-1 text-slate-500 uppercase tracking-tight">
            Verification Code
          </label>
          <input
            type="text"
            maxLength="6"
            placeholder="000000"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            className="w-full px-4 py-3 text-center text-xl tracking-[0.5em] font-mono border border-[#e2ecf3] rounded-full outline-none focus:border-[#1e6f9f] focus:ring-[3px] focus:ring-[#1e6f9f]/10 transition-all"
            required
          />
        </div>

        <button 
          type="submit" 
          disabled={code.length < 6 || isLoading}
          className="w-full py-3.5 bg-black text-white rounded-full text-sm font-bold shadow-md hover:bg-slate-800 transition-all flex items-center justify-center gap-2 disabled:bg-slate-300"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify Code"}
        </button>

        <button 
          type="button"
          onClick={onBack}
          className="w-full flex items-center justify-center gap-2 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Reset
        </button>
      </form>
    </div>
  );
};

export default VerifyResetCode;