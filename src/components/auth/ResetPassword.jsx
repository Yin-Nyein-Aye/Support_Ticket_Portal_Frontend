import React, { useState } from 'react';
import { Lock, Eye, EyeOff, CheckCircle2, Loader2 } from 'lucide-react';

const ResetPassword = ({ onComplete }) => {
  const [passwords, setPasswords] = useState({ new: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) return alert("Passwords do not match");
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onComplete();
    }, 1500);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="text-center mb-8">
        <h3 className="text-lg font-extrabold text-slate-900">Set New Password</h3>
        <p className="text-xs text-slate-500 mt-1">Must be at least 8 characters long.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* New Password */}
        <div className="space-y-1.5">
          <label className="text-[12px] font-bold ml-1 text-slate-500 uppercase tracking-tight">New Password</label>
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              value={passwords.new}
              onChange={(e) => setPasswords({...passwords, new: e.target.value})}
              className="w-full px-4 py-3 border border-[#e2ecf3] rounded-full text-sm outline-none focus:border-[#1e6f9f] transition-all"
              required
            />
            <button 
              type="button" 
              onClick={() => setShowPass(!showPass)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div className="space-y-1.5">
          <label className="text-[12px] font-bold ml-1 text-slate-500 uppercase tracking-tight">Confirm Password</label>
          <input
            type={showPass ? "text" : "password"}
            value={passwords.confirm}
            onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
            className="w-full px-4 py-3 border border-[#e2ecf3] rounded-full text-sm outline-none focus:border-[#1e6f9f] transition-all"
            required
          />
        </div>

        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full py-3.5 bg-black text-white rounded-full text-sm font-bold shadow-md hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Update Password"}
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;