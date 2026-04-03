import React from 'react';
import { Plus } from 'lucide-react';
import FilterBar from '../agent/FilterBar'; 

const NavBar = ({ onNewTicket, filterProps }) => (
  <nav className="bg-white border-b border-slate-200 px-4 py-2 flex flex-col lg:flex-row items-center gap-4 shrink-0 z-20">
    {/* Left Side Actions */}
    <div className="flex items-center gap-2 shrink-0">
      <button className="px-4 py-1.5 text-sm font-black bg-black text-white rounded-lg shadow-sm">
        Tickets
      </button>
      <div className="h-4 w-px bg-slate-200 mx-1"></div>
      <button 
        onClick={onNewTicket}
        className="text-xs font-bold text-slate-700 px-3 py-1.5 hover:bg-slate-50 rounded-lg border border-slate-200 transition-colors flex items-center gap-1.5 shrink-0"
      >
        <Plus className="w-4 h-4" /> New Ticket
      </button>
    </div>

    {/* Integrated FilterBar */}
    <div className="flex-1 w-full flex justify-end">
      <div className="w-full max-w-4xl">
        <FilterBar 
          {...filterProps} 
          showOrgFilter={false} 
          isNavMode={true} 
        />
      </div>
    </div>
  </nav>
);

export default NavBar;