import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

import AuthTabs from "../components/auth/AuthTabs";
import SignInForm from "../components/auth/SignInForm";
import RegisterForm from "../components/auth/RegisterForm";
import ForgotPassword from "../components/auth/ForgotPassword";
import VerifyResetCode from "../components/auth/VerifyResetCode";
import ResetPassword from "../components/auth/ResetPassword";

import { useAuth } from "../hooks/useAuth";
import { useOrganizations } from "../hooks/getOrganizations";

function AuthPortal() {
  const [activeTab, setActiveTab] = useState("signin");
  const currentYear = new Date().getFullYear();

  const { errors, success, setSuccess, clearMessages, login, register } = useAuth();
  const { organizations, orgSelected, setOrgSelected } = useOrganizations();

  const switchTab = (tab) => {
    setActiveTab(tab);
    clearMessages();
  };

  const isAuthTab = !["forgot", "verify", "reset_final"].includes(activeTab);

  return (
    <div className="min-h-screen flex flex-col bg-[#f0f4fc] font-['Inter'] text-[#0a2540]">
      <main className="flex-1 h-screen flex items-start justify-center py-10 px-6">
        <div className="w-full max-w-[460px] bg-white rounded-[28px] border border-[#e9f0f6] shadow-[0_4px_12px_rgba(0,0,0,0.02)] p-8 md:p-10 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">

          {isAuthTab && (
            <h2 className="text-center text-xl font-extrabold tracking-tight mb-6">
              {activeTab === "signin" ? "Sign In" : "Create Account"}
            </h2>
          )}

          {isAuthTab && (
            <AuthTabs activeTab={activeTab} onSwitch={switchTab} />
          )}

          {success && (
            <div className="flex items-center gap-2.5 bg-[#e6f4ea] border border-[#2c8f5c] text-[#2c6e4e] p-3 rounded-full text-xs mb-5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {success}
            </div>
          )}

          {activeTab === "forgot" && (
            <ForgotPassword
              onBack={() => switchTab("signin")}
              onNext={() => setActiveTab("verify")}
            />
          )}

          {activeTab === "verify" && (
            <VerifyResetCode
              onBack={() => setActiveTab("forgot")}
              onVerified={() => setActiveTab("reset_final")}
            />
          )}

          {activeTab === "reset_final" && (
            <ResetPassword
              onComplete={() => {
                setSuccess("Password updated successfully! Please sign in.");
                setActiveTab("signin");
              }}
            />
          )}

          {activeTab === "signin" && (
            <SignInForm
              onLogin={login}
              onForgotPassword={() => setActiveTab("forgot")}
              errors={errors}
            />
          )}

          {activeTab === "register" && (
            <RegisterForm
              onRegister={register}
              errors={errors}
              organizations={organizations}
              orgSelected={orgSelected}
              setOrgSelected={setOrgSelected}
            />
          )}

        </div>
      </main>

      <footer className="w-full h-16 border-t border-slate-200 bg-white/80 backdrop-blur-md flex items-center shrink-0">
        <div className="w-full px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-[12px] font-medium text-slate-500 tracking-tight text-center sm:text-left">
            © {currentYear}{" "}
            <span className="text-slate-900 font-bold">Support Ticket Portal</span>.
            <span className="hidden sm:inline"> All rights reserved.</span>
          </span>
        </div>
      </footer>
    </div>
  );
}

export default AuthPortal;