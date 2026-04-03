import { useEffect, useRef, useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import api from "../../service/api";

function VerifyEmail() {
  const [code, setCode] = useState(Array(6).fill(""));
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [timer, setTimer] = useState(30);
  const [loading, setLoading] = useState(false);
  const inputsRef = useRef([]);

  // Countdown timer
  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // Focus first input on mount
  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  // Handle individual input
  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setError("");
    setSuccess("");

    if (value && index < 5) inputsRef.current[index + 1]?.focus();
  };

  const handleBackspace = (e, index) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;

    const newCode = Array(6).fill("");
    for (let i = 0; i < pasted.length; i++) {
      newCode[i] = pasted[i];
    }
    setCode(newCode);
    inputsRef.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fullCode = code.join("").replace(/\D/g, "");
    const email = localStorage.getItem("verify_email")?.trim().toLowerCase();
    console.log("FINAL DATA:", {
      email,
      otp: fullCode,
      type: typeof fullCode
    });
    //  console.log("Payload sending to backend:", { email, otp: fullCode });

    if (!email) {
      setError("Email session expired. Please register again.");
      return;
    }

    if (fullCode.length !== 6) {
      setError("Please enter all 6 digits.");
      return;
    }

    
    setLoading(true);
    
    try {
      const res = await api.post("/verify", { email, otp: fullCode });

      const responseData = res.data.data ?? res.data;

      if (responseData?.access_token) {
        
        localStorage.setItem("token", responseData.access_token);

        localStorage.setItem("user",JSON.stringify(responseData.user ?? responseData));

        setSuccess("Email verified! Redirecting...");
        localStorage.removeItem("verify_email");

        setTimeout(() => {
          window.location.href = "/client-dashboard";
        }, 1000);
      } else {
        setError(res.data?.message || "Invalid code.");
      }
    } catch (err) {
      const serverMessage = err.response?.data?.message;
      setError(serverMessage || "Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    const email = localStorage.getItem("verify_email")?.trim().toLowerCase();
    if (!email) {
      setError("Email not found. Please register again.");
      return;
    }

    try {
      await api.post("/resend-otp", { email });
      setCode(Array(6).fill(""));
      setTimer(30);
      setError("");
      setSuccess("A new verification code has been sent.");
      inputsRef.current[0]?.focus();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to resend code.");
    }
  };

  return (
    <div className="h-screen w-full bg-[#f0f4fc] font-['Inter'] text-[#0a2540]">
      <main className="flex-1 flex justify-center items-center py-10 px-4">
        <div className="w-full max-w-md bg-white rounded-2xl border border-[#e9f0f6] shadow-lg p-8 sm:p-10">

          <h2 className="text-center text-xl font-extrabold tracking-tight mb-2">
            Verify Your Email
          </h2>
          <p className="text-center text-sm text-slate-400 mb-6">
            Enter the 6-digit code sent to your email address.
          </p>

          {success && (
            <div className="flex items-center gap-2.5 bg-[#e6f4ea] border border-[#2c8f5c] text-[#2c6e4e] p-3 rounded-full text-xs mb-5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {success}
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2.5 bg-red-50 border border-red-300 text-red-600 p-3 rounded-full text-xs mb-5">
              <XCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex justify-center gap-2 sm:gap-3" onPaste={handlePaste}>
              {code.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputsRef.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleBackspace(e, index)}
                  className={`w-11 h-12 sm:w-12 sm:h-13 text-center text-lg font-bold border rounded-xl outline-none transition-all ${
                    error
                      ? "border-red-400 bg-red-50 focus:ring-2 focus:ring-red-300"
                      : "border-[#e2ecf3] focus:border-[#1e6f9f] focus:ring-[3px] focus:ring-[#1e6f9f]/10"
                  }`}
                />
              ))}
            </div>

            <div className="text-center text-sm">
              {timer > 0 ? (
                <span className="text-slate-400">
                  Resend available in <span className="font-semibold text-slate-600">{timer}s</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  className="font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  Resend verification code
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-black text-white rounded-full text-sm font-bold hover:bg-[#242629] transition-all shadow-md active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Verifying..." : "Verify Email"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default VerifyEmail;