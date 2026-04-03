import React from 'react';
import { User, AlertCircle } from 'lucide-react';

const TicketTable = ({ tickets, activeIdx, onSelectTicket }) => {
  return (
    <div className="flex-1 border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm overflow-y-auto">
      
      {/* --- DESKTOP TABLE VIEW (Visible on md and up) --- */}
      <div className="hidden md:block">
        <table className="w-full text-left text-[13px]">
          <thead className="bg-slate-50 sticky top-0 border-b border-slate-200 z-10">
            <tr>
              <th className="p-4 font-black text-slate-500 uppercase text-[10px] tracking-widest">Id</th>
              <th className="p-4 font-black text-slate-500 uppercase text-[10px] tracking-widest">Ticket</th>
              <th className="p-4 font-black text-slate-500 uppercase text-[10px] tracking-widest">Status</th>
              <th className="p-4 font-black text-slate-500 uppercase text-[10px] tracking-widest">Priority</th>
              <th className="p-4 font-black text-slate-500 uppercase text-[10px] tracking-widest">SLA Status</th>
              <th className="p-4 font-black text-slate-500 uppercase text-[10px] tracking-widest">Ref</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tickets.map((t, i) => (
              <tr
                key={t.id}
                onClick={() => onSelectTicket(i, t.id)}
                className={`cursor-pointer transition-all hover:bg-slate-50 ${activeIdx === i ? "bg-indigo-50/50" : ""}`}
              >
                {/* ID Column */}
                <td className="p-4 font-mono text-[11px] text-slate-400 font-bold">
                  {t.id}
                </td>
                
                {/* Ticket Title & Creator */}
                <td className="p-4">
                  <div className="font-bold text-slate-900 text-[16px] truncate max-w-[200px]">{t.title}</div>
                  {/* <div className="text-[11px] font-medium text-slate-400">{t.creator?.first_name || 'System'}</div> */}
                </td>

                {/* Status */}
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded-md font-bold text-[12px] uppercase border ${t.status === 'open' ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-purple-50 text-purple-600 border-purple-100"}`}>
                    {t.status}
                  </span>
                </td>

                {/* Priority */}
                <td className="p-4">
                  <span className="text-sm font-bold text-slate-700">{t.priority?.name || 'Low'}</span>
                </td>

                {/* SLA Status */}
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded-md font-bold text-[12px] uppercase border ${t.sla_status === 'overdue' ? "bg-red-50 text-red-600 border-red-100" : "bg-blue-50 text-blue-600 border-blue-100"}`}>
                    {t.sla_status || 'Pending'}
                  </span>
                </td>

                {/* Reference Number */}
                <td className="p-4 text-slate-500 text-[11px] font-mono">#{t.reference_number}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- MOBILE CARD VIEW (Visible below md) --- */}
      <div className="md:hidden divide-y divide-slate-100">
        {tickets.map((t, i) => (
          <div
            key={t.id}
            onClick={() => onSelectTicket(i, t.id)}
            className={`p-4 transition-all active:bg-slate-100 ${activeIdx === i ? "bg-indigo-50 border-l-4 border-indigo-600" : "bg-white"}`}
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-slate-400">ID: {t.id}</span>
                <span className={`px-2 py-0.5 rounded-md font-black text-[9px] uppercase border ${t.status === 'open' ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-purple-50 text-purple-600 border-purple-100"}`}>
                  {t.status}
                </span>
              </div>
              <span className={`px-2 py-0.5 rounded-md font-black text-[9px] uppercase border ${t.sla_status === 'overdue' ? "bg-red-50 text-red-600 border-red-100" : "bg-blue-50 text-blue-600 border-blue-100"}`}>
                {t.sla_status || 'Waiting Assignment'}
              </span>
            </div>

            <h3 className="font-bold text-slate-900 text-sm leading-snug mb-3">
              {t.title}
            </h3>

            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <User className="w-3 h-3 text-slate-400" />
                  <span className="text-[11px] font-bold text-slate-500">{t.creator?.first_name || 'System'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 text-slate-400" />
                  <span className="text-[11px] font-bold text-slate-700">{t.priority?.name || 'Low'}</span>
                </div>
              </div>
              <span className="text-[10px] font-mono text-slate-400">#{t.reference_number}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TicketTable;