import { useState } from "react";
import { Eye, EyeOff, XCircle } from "lucide-react";

function SignInForm({ onLogin, onForgotPassword, errors }) {
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(loginData);
  };

  const errorMessage = errors.loginEmail || errors.loginPassword;

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">

      {errorMessage && (
        <div className="flex items-center gap-2.5 bg-red-50 border border-red-300 text-red-600 p-3 rounded-full text-xs mb-1">
          <XCircle className="w-4 h-4 shrink-0" />
          {errorMessage}
        </div>
      )}

      <div className="space-y-1">
        <label className="text-[11px] font-bold ml-1 text-slate-500 uppercase">
          Email Address
        </label>
        <input
          type="email"
          placeholder="you@example.com"
          value={loginData.email}
          onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
          className={`w-full px-4 py-2.5 border rounded-full text-sm outline-none transition-all
            ${errors.loginEmail
              ? "border-red-400 bg-red-50 focus:ring-2 focus:ring-red-300"
              : "border-[#e2ecf3] focus:border-[#1e6f9f] focus:ring-[3px] focus:ring-[#1e6f9f]/10"
            }`}
        />
      </div>

      <div className="space-y-1">
        <label className="text-[11px] font-bold ml-1 text-slate-500 uppercase">
          Password
        </label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder=". . ."
            value={loginData.password}
            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
            className={`w-full px-4 py-2.5 pr-12 border rounded-full text-sm outline-none transition-all
              ${errors.loginPassword
                ? "border-red-400 bg-red-50 focus:ring-2 focus:ring-red-300"
                : "border-[#e2ecf3] focus:border-[#1e6f9f] focus:ring-[3px] focus:ring-[#1e6f9f]/10"
              }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6f8aac]"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={onForgotPassword}
        className="text-[14px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
      >
        Forgot password?
      </button>

      <button
        type="submit"
        className="w-full py-3 mt-2 bg-black text-white rounded-full text-sm font-bold hover:bg-[#242629] transition-all shadow-md active:scale-[0.98]"
      >
        Sign In
      </button>
    </form>
  );
}

export default SignInForm;