import React from 'react';

const StatsHeader = ({ data = [] }) => {
  // Calculate counts based on ticket status
  const stats = [
    { 
      label: "Total Tickets", 
      value: data.length, 
      color: "text-slate-900" 
    },
    { 
      label: "In Progress", 
      value: data.filter(t => t.status?.toLowerCase() === 'in_progress').length, 
      color: "text-blue-600" 
    },
    { 
      label: "Open", 
      value: data.filter(t => t.status?.toLowerCase() === 'open').length, 
      color: "text-emerald-600" 
    },
    { 
      label: "Closed/Resolved", 
      value: data.filter(t => ['closed', 'resolved'].includes(t.status?.toLowerCase())).length, 
      color: "text-slate-500" 
    },
  ];

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-slate-100 border-b border-slate-200 shrink-0 bg-white transition-all duration-500">
      {stats.map((s, i) => (
        <div key={i} className="p-3 lg:p-4 transition-colors hover:bg-slate-50/50">
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-0.5 truncate">
            {s.label}
          </p>
          <p className={`text-xl lg:text-2xl font-black tracking-tight ${s.color}`}>
            {s.value}
          </p>
        </div>
      ))}
    </section>
  );
};

export default StatsHeader;