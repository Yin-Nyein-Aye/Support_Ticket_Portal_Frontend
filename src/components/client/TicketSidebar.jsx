import React from "react";
import { Clock, AlertCircle, Edit2, Trash2, User, Loader2, Building2 } from "lucide-react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

const TicketSidebar = ({
  tickets,
  isLoading,
  activeIdx,
  setActiveIdx,
  setIsMobileDetailOpen,
  isMobileDetailOpen,
  onEdit,
  onDelete,
}) => {
  
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

// FIX: Change 'organisation?.name' to 'organisation_name'
const userOrgName = 
  currentUser.organisation_name || 
  currentUser.organisation?.name || 
  tickets[0]?.organisation?.name || 
  "Personal Account";

console.log("Current User Org:", userOrgName);
  

  const getStatusStyles = (status) => {
    const s = typeof status === "object" ? status?.name : status;
    const formatted = s?.toLowerCase().replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) || "Unknown";
    const sentence = `Ticket is ${formatted}`;

    switch (s?.toLowerCase()) {
      case "open": return { label: sentence, color: "bg-emerald-50 text-emerald-700 border-emerald-100" };
      case "in_progress": return { label: sentence, color: "bg-blue-50 text-blue-700 border-blue-100" };
      case "resolved":
      case "closed": return { label: sentence, color: "bg-slate-100 text-slate-700 border-slate-200" };
      default: return { label: sentence, color: "bg-indigo-50 text-indigo-700 border-indigo-100" };
    }
  };

  const getPriorityStyles = (priority) => {
    const p = typeof priority === "object" ? priority?.name : priority;
    const val = p || "Normal";
    const sentence = `Priority level is ${val.toLowerCase()}`;
    switch (val) {
      case "Critical":
      case "High": return { label: sentence, color: "bg-red-50 text-red-700 border-red-100" };
      case "Normal":
      case "Medium": return { label: sentence, color: "bg-orange-50 text-orange-700 border-orange-100" };
      default: return { label: sentence, color: "bg-slate-50 text-slate-600 border-slate-200" };
    }
  };

  const getSLAStyles = (slaStatus) => {
    const s = slaStatus?.toLowerCase();
    if (s === "overdue" || s === "breached") return { label: "SLA Overdue", color: "text-red-700 bg-red-50 border-red-100", icon: <AlertCircle className="w-3 h-3" /> };
    if (s === "warning") return { label: "SLA Warning", color: "text-amber-700 bg-amber-50 border-amber-100", icon: <Clock className="w-3 h-3" /> };
    return { label: "SLA On Track", color: "text-emerald-700 bg-emerald-50 border-emerald-100", icon: <Clock className="w-3 h-3" /> };
  };

  if (isLoading) {
    return (
      <div className="flex-1 lg:w-1/2 flex flex-col items-center justify-center bg-white border-r border-slate-200 h-full">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className={`flex-1 lg:w-1/2 bg-white border-r border-slate-200 flex flex-col shrink-0 h-full ${isMobileDetailOpen ? "hidden lg:flex" : "flex"}`}>
      
      {/* HEADER SECTION: Title + User's Organization */}
      <div className="p-4 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-20">
        <div className="flex items-center gap-2">
          <h2 className="font-black text-slate-900 text-[11px] uppercase tracking-widest">Organisation -</h2>
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[12px] font-black uppercase tracking-tight shadow-sm">
            <Building2 className="w-2.5 h-2.5" />
            {userOrgName}
          </span>
        </div>
        <span className="text-[11px] bg-slate-900 px-2 py-0.5 rounded text-white font-black">{tickets?.length || 0}</span>
      </div>

      <div className="overflow-y-auto flex-1 divide-y divide-slate-100">
        {tickets.map((t, i) => {
          const status = getStatusStyles(t.status);
          const priority = getPriorityStyles(t.priority);
          const sla = getSLAStyles(t.sla_status);
          const agent = t.assignee;
          const agentName = agent ? (agent.first_name || agent.name ? `${agent.first_name || ''} ${agent.last_name || ''}`.trim() : agent.email) : "Waiting for Agent";
          const isEditable = (typeof t.status === 'object' ? t.status?.name : t.status)?.toLowerCase() === 'open';

          return (
            <div
              key={t.id}
              onClick={() => { setActiveIdx(i); setIsMobileDetailOpen(true); }}
              className={`p-4 md:p-5 cursor-pointer transition-all border-l-[4px] relative group ${
                activeIdx === i ? "bg-indigo-50/50 border-indigo-600" : "hover:bg-slate-50 border-transparent"
              }`}
            >
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-[9px] text-indigo-700 font-black bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100 uppercase">ID: {t.id}</span>
                <span className="text-[9px] text-slate-500 font-black bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">#{t.reference_number}</span>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 mb-4">
                <h4 className={`text-sm md:text-[14px] font-black leading-tight flex-1 truncate ${activeIdx === i ? "text-indigo-950" : "text-slate-900"}`}>
                  {t.title}
                </h4>
                
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className={`px-2 py-0.5 rounded border text-[9px] font-black whitespace-nowrap leading-none ${status.color}`}>
                    <span className="text-[14px]">{status.label}</span>
                  </div>
                  <div className={`px-2 py-0.5 rounded border text-[9px] font-black whitespace-nowrap leading-none ${priority.color}`}>
                    <span className="text-[14px]">{priority.label}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-2 text-slate-500">
                  <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
                    <User className="w-3 h-3" />
                  </div>
                  <span className="text-[10px] md:text-[11px] font-bold truncate max-w-[100px]">{agentName}</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded border font-black uppercase tracking-tight ${sla.color}`}>
                    {sla.icon} <span className=" text-[13px]">{sla.label}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold whitespace-nowrap">{dayjs(t.updated_at).fromNow()}</span>
                </div>
              </div>

              {isEditable && (
                <div className="absolute right-2 top-2 md:right-4 md:top-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-all transform translate-y-1 group-hover:translate-y-0">
                  <button onClick={(e) => { e.stopPropagation(); onEdit(t); }} className="p-1.5 bg-white shadow-sm rounded border border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-100"><Edit2 className="w-3 h-3" /></button>
                  <button onClick={(e) => { e.stopPropagation(); onDelete(t.id); }} className="p-1.5 bg-white shadow-sm rounded border border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-100"><Trash2 className="w-3 h-3" /></button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TicketSidebar;