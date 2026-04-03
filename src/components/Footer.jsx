import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-4 px-8 border-t border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto">
        <p className="text-[13px] text-slate-500">
          © {currentYear} <span className="text-slate-900 font-bold">Support Ticket Portal.</span>
          <span className="hidden sm:inline"> All rights reserved.</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;