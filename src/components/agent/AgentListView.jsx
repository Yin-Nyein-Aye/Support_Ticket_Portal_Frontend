import React, { useState } from 'react';
import { Trash2, Mail, Shield, UserPlus, X, ChevronDown } from 'lucide-react';
import { useUsers, useAgents, useAssignAgent, useDeleteUser } from "../../hooks/useUsers";

const AgentListView = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // 1. Fetch Data via Hooks
  const { data: usersResponse } = useUsers();
  const { data: agentsResponse, isLoading } = useAgents();
  const assignMutation = useAssignAgent();
  const deleteMutation = useDeleteUser();

  // 2. Safely extract arrays (Handling Laravel Resource 'data' wrapper)
  const allUsers = usersResponse?.data || usersResponse || [];
  const agents = agentsResponse?.data || agentsResponse || [];

  // Helper to process agent data consistently for both views
  const formatAgent = (agent) => {
    const fName = agent.first_name || agent.firstName || "";
    const mName = agent.middle_name || agent.middleName || "";
    const lName = agent.last_name || agent.lastName || "";
    const fullName = `${fName} ${mName} ${lName}`.replace(/\s+/g, ' ').trim();
    
    const activeVal = agent.is_active ?? agent.status ?? agent.active;
    const isActive = activeVal == 1 || activeVal === true || activeVal === "1";
    
    return {
      displayName: fullName || agent.name || "Unknown Agent",
      isActive,
      roleName: agent.roles?.[0]?.name || "Agent"
    };
  };

  return (
    <div className="flex-1 p-4 md:p-6 overflow-y-auto bg-slate-50/30">
      <div className="max-w-6xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Support Agents</h2>
            <p className="text-sm text-slate-500">Manage team members and access levels.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-black text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg hover:bg-slate-800 transition-all active:scale-95 shrink-0"
          >
            <UserPlus className="w-4 h-4" /> 
            <span>Assign Agent</span>
          </button>
        </div>

        {/* --- MAIN CONTENT AREA --- */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          
          {/* DESKTOP TABLE (Visible md and up) */}
          <table className="hidden md:table w-full text-left text-[14px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 font-bold text-slate-400 uppercase text-[11px]">Agent Details</th>
                <th className="p-4 font-bold text-slate-400 uppercase text-[11px]">Role</th>
                <th className="p-4 font-bold text-slate-400 uppercase text-[11px]">Status</th>
                <th className="p-4 font-bold text-slate-400 uppercase text-[11px] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {agents.map((agent) => {
                const { displayName, isActive, roleName } = formatAgent(agent);
                return (
                  <tr key={agent.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center font-bold text-indigo-600 border border-indigo-100 shrink-0">
                          {displayName.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 truncate">{displayName}</div>
                          <div className="text-xs text-slate-500 flex items-center gap-1">
                            <Mail className="w-3 h-3" /> {agent.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-medium text-slate-700">
                      <div className="flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-slate-400" />
                        <span className="capitalize">{roleName}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <StatusBadge status={isActive ? "Active" : "Inactive"} />
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => deleteMutation.mutate(agent.id)} 
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* MOBILE LIST (Visible only on mobile) */}
          <div className="md:hidden divide-y divide-slate-100">
            {agents.map((agent) => {
              const { displayName, isActive, roleName } = formatAgent(agent);
              return (
                <div key={agent.id} className="p-4 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center font-bold text-indigo-600 border border-indigo-100 shrink-0">
                        {displayName.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 truncate text-sm">{displayName}</div>
                        <div className="text-xs text-slate-500 truncate">{agent.email}</div>
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteMutation.mutate(agent.id)} 
                      className="p-2 text-red-500 bg-red-50 rounded-lg active:scale-95"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex justify-between items-center bg-slate-50/50 p-2 rounded-lg">
                    <div className="flex items-center gap-1.5 text-[12px] font-medium text-slate-600">
                      <Shield className="w-3.5 h-3.5 text-slate-400" />
                      <span className="capitalize">{roleName}</span>
                    </div>
                    <StatusBadge status={isActive ? "Active" : "Inactive"} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* EMPTY STATE */}
          {!isLoading && agents.length === 0 && (
            <div className="p-12 text-center">
              <div className="text-slate-400 font-medium">No agents found</div>
              <p className="text-xs text-slate-500 mt-1">Assign a user to see them here.</p>
            </div>
          )}
        </div>
      </div>

      {/* ASSIGN MODAL */}
      <AssignModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        users={allUsers}
        onAssign={(id) => assignMutation.mutate(id)}
      />
    </div>
  );
};

/* --- SUB-COMPONENTS --- */

const AssignModal = ({ isOpen, onClose, users, onAssign }) => {
  const [selectedUser, setSelectedUser] = useState("");

  if (!isOpen) return null;

  const handleAssign = () => {
    if (!selectedUser) return;
    onAssign(selectedUser);
    onClose();
    setSelectedUser("");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-sm rounded-[32px] shadow-2xl p-8 animate-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-slate-900">Assign New Agent</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1">
              Select User from Database
            </label>
            <div className="relative">
              <select 
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-2xl p-4 text-[15px] font-bold text-slate-800 outline-none focus:border-indigo-500 cursor-pointer pr-10 transition-all"
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
              >
                <option value="">Choose a user...</option>
                {users.map((user) => {
                  const f = user.first_name || "";
                  const m = user.middle_name || "";
                  const l = user.last_name || "";
                  const fullName = `${f} ${m} ${l}`.replace(/\s+/g, ' ').trim();
                  return (
                    <option key={user.id} value={user.id}>
                      {fullName || user.email}
                    </option>
                  );
                })}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <button 
            onClick={handleAssign}
            disabled={!selectedUser}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold py-4 rounded-2xl transition-all shadow-md active:scale-[0.98]"
          >
            Assign as Agent
          </button>
        </div>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }) => (
  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
    status === 'Active' 
      ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
      : 'bg-amber-50 text-amber-600 border border-amber-100'
  }`}>
    {status}
  </span>
);

export default AgentListView;