import React, { useState, useRef, useEffect } from 'react';
import { Zap, Settings, LogOut, User } from 'lucide-react';

const Header = ({ isMobileDetailOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [user, setUser] = useState(null);
  const [dashboardType, setDashboardType] = useState("");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser && storedUser !== "undefined") {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Failed to parse user JSON:", error);
        setUser(null);
      }
    }

    const path = window.location.pathname;
    if (path.includes("client-dashboard")) {
      setDashboardType("Client Dashboard");
    } else if (path.includes("agent-dashboard")) {
      setDashboardType("Agent Dashboard");
    }
  }, []);

  const getFullName = () => {
    if (!user) return "";
    return [user.first_name, user.middle_name, user.last_name]
      .filter(Boolean)
      .join(" ");
  };

  const handleLogout = async () => {
    try {
      // await api.post("/logout");
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/";
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }; 
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className={`w-full bg-white border-b border-slate-200 px-4 md:px-6 py-3 items-center justify-between shrink-0 z-[100] relative 
      ${isMobileDetailOpen ? 'hidden lg:flex' : 'flex'}`}>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center shadow-lg shadow-indigo-200">
          <Zap className="w-5 h-5 text-white" fill="currentColor" />
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden md:block text-lg font-black text-slate-900 tracking-tight whitespace-nowrap">
            Support Ticket Portal
          </span>
          
          {dashboardType && (
            <div className="px-2 py-0.5 bg-indigo-50 border border-indigo-100 rounded text-[10px] md:text-[11px] font-black text-indigo-700 uppercase tracking-widest">
              {dashboardType}
            </div>
          )}
        </div>
      </div>
      
      {user && (
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 md:gap-3 hover:bg-indigo-50 bg-slate-50 p-1 md:p-1.5 md:pr-3 rounded-2xl transition-all active:scale-95 border border-transparent hover:border-indigo-100"
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center border-2 border-white shadow-sm shrink-0">
              <span className="text-white text-[10px] font-black">
                {getFullName().substring(0, 2).toUpperCase()}
              </span>
            </div>

            <div className="text-left hidden sm:block">
              <p className="text-[14px] font-black text-slate-900 leading-tight">
                {getFullName()}
              </p>
              <p className="text-[10px] font-bold text-slate-400">{user.email}</p>
            </div>
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-[20px] shadow-xl shadow-slate-200/50 p-2 animate-in fade-in zoom-in-95 duration-150 origin-top-right">
              {/* <button className="w-full flex items-center gap-3 px-3 py-2.5 text-[12px] font-black text-slate-600 hover:bg-slate-50 hover:text-indigo-600 rounded-xl transition-colors">
                <User className="w-4 h-4" />
                Profile
              </button>
              
              <button className="w-full flex items-center gap-3 px-3 py-2.5 text-[12px] font-black text-slate-600 hover:bg-slate-50 hover:text-indigo-600 rounded-xl transition-colors">
                <Settings className="w-4 h-4" />
                Settings
              </button> */}

              {/* <div className="h-px bg-slate-100 my-1 mx-2" /> */}

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-[12px] font-black text-red-500 hover:bg-red-50 rounded-xl transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;