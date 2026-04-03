import React, { useState } from 'react';
import { Mail, ArrowLeft, CheckCircle2, Loader2, XCircle } from 'lucide-react';

const ForgotPassword = ({ onBack }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); 
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className="text-center py-4 animate-in fade-in zoom-in-95 duration-300">
        <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Check your email</h3>
        <p className="text-sm text-slate-500 mb-8">
          We've sent a password reset link to <br />
          <span className="font-semibold text-slate-700">{email}</span>
        </p>
        <button 
          onClick={onBack}
          className="w-full py-4 bg-black text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all"
        >
          Back to Sign In
        </button>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="text-center mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-3">Forgot Password</h2>
        <p className="text-sm text-slate-500 leading-relaxed px-4">
          Enter your email and we'll send you instructions to reset your password.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              disabled={status === 'loading'}
              className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-xl text-sm outline-none focus:border-slate-400 transition-all disabled:bg-slate-50"
            />
          </div>
          {error && (
            <div className="flex items-center gap-1.5 text-red-500 text-xs mt-2 ml-1">
              <XCircle className="w-3.5 h-3.5" />
              {error}
            </div>
          )}
        </div>

        <button 
          type="submit" 
          disabled={status === 'loading'}
          className="w-full py-4 bg-black text-white rounded-full text-sm font-bold hover:bg-slate-900 transition-all flex items-center justify-center gap-2"
        >
          {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Send Reset Link'}
        </button>

        <button 
          type="button"
          onClick={onBack}
          className="w-full flex items-center justify-center gap-2 text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Sign In
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;