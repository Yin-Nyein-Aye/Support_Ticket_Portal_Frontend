import { useState } from "react";
import { Eye, EyeOff, XCircle } from "lucide-react";

function RegisterForm({ onRegister, errors, organizations, orgSelected, setOrgSelected }) {
  const [registerData, setRegisterData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegister({ ...registerData, orgSelected });
  };

  const errorMessage = errors.firstName || errors.email || errors.password || errors.organisation_id || errors.lastName;

  const inputClass = (hasError) =>
    `w-full px-4 py-2.5 border rounded-full text-sm outline-none transition-all ${
      hasError
        ? "border-red-400 bg-red-50 focus:ring-2 focus:ring-red-300"
        : "border-[#e2ecf3] focus:border-[#1e6f9f] focus:ring-2 focus:ring-[#1e6f9f]/10"
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">

      {errorMessage && (
        <div className="flex items-center gap-2.5 bg-red-50 border border-red-300 text-red-600 p-3 rounded-full text-xs mb-1">
          <XCircle className="w-4 h-4 shrink-0" />
          {errorMessage}
        </div>
      )}

      {/* Name row */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 space-y-1">
          <label className="text-[10px] sm:text-[11px] font-bold ml-1 text-slate-500 uppercase">
            First Name
          </label>
          <input
            type="text"
            value={registerData.firstName}
            onChange={(e) => setRegisterData({ ...registerData, firstName: e.target.value })}
            className={inputClass(errors.firstName)}
          />
        </div>

        <div className="flex-1 space-y-1">
          <label className="text-[10px] sm:text-[11px] font-bold ml-1 text-slate-500 uppercase">
            Middle Name
          </label>
          <input
            type="text"
            value={registerData.middleName}
            onChange={(e) => setRegisterData({ ...registerData, middleName: e.target.value })}
            className={inputClass(false)}
          />
        </div>

        <div className="flex-1 space-y-1">
          <label className="text-[10px] sm:text-[11px] font-bold ml-1 text-slate-500 uppercase">
            Last Name
          </label>
          <input
            type="text"
            value={registerData.lastName}
            onChange={(e) => setRegisterData({ ...registerData, lastName: e.target.value })}
            className={inputClass(errors.lastName)}
          />
        </div>
      </div>

      {/* Email */}
      <div className="space-y-1">
        <label className="text-[11px] font-bold ml-1 text-slate-500 uppercase">
          Email Address
        </label>
        <input
          type="email"
          value={registerData.email}
          onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
          placeholder="you@company.com"
          className={inputClass(errors.email)}
        />
      </div>

      {/* Password */}
      <div className="space-y-1">
        <label className="text-[11px] font-bold ml-1 text-slate-500 uppercase">
          Password 
        </label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder=". . ."
            value={registerData.password}
            onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
            className={inputClass(errors.password) + " pr-12"}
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

      {/* Organization */}
      <div className="space-y-1">
        <label className="text-[11px] font-bold ml-1 text-slate-500 uppercase">
          Organization 
        </label>
        <select
          value={orgSelected?.id || ""}
          onChange={(e) => {
            const found = organizations.find((o) => o.id === Number(e.target.value));
            setOrgSelected(found || null);
          }}
          className={`${inputClass(errors.organisation_id)} appearance-none cursor-pointer bg-white bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%236f8aac%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%226 9 12 15 18 9%22></polyline></svg>')] bg-no-repeat bg-[position:right_16px_center]`}
        >
          {organizations.length === 0 ? (
            <option value="">No organizations available</option>
          ) : (
            <>
              <option value="">— Select an organization —</option>
              {organizations.map((org) => (
                <option key={org.id} value={org.id}>
                  {org.name}
                </option>
              ))}
            </>
          )}
        </select>
      </div>

      <button
        type="submit"
        className="w-full py-3.5 mt-4 bg-black text-white rounded-full text-sm font-bold hover:bg-[#242629] transition-all shadow-md active:scale-[0.98]"
      >
        Create Account
      </button>
    </form>
  );
}

export default RegisterForm;