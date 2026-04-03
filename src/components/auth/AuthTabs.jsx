function AuthTabs({ activeTab, onSwitch }) {
  return (
    <div className="flex bg-[#eceef1] rounded-full p-[3px] mb-6">
      <button
        type="button"
        onClick={() => onSwitch("signin")}
        className={`flex-1 py-2.5 text-sm font-semibold rounded-full transition-all duration-200 ${
          activeTab === "signin"
            ? "bg-black text-white shadow-lg"
            : "text-[#5f7c9c] hover:bg-[#eef3fc]"
        }`}
      >
        Sign In
      </button>
      <button
        type="button"
        onClick={() => onSwitch("register")}
        className={`flex-1 py-2.5 text-sm font-semibold rounded-full transition-all duration-200 ${
          activeTab === "register"
            ? "bg-black text-white shadow-lg"
            : "text-[#5f7c9c] hover:bg-[#eef3fc]"
        }`}
      >
        Create Account
      </button>
    </div>
  );
}

export default AuthTabs;