import React from 'react';
import { Hash, Building2, Pencil, Trash2 } from "lucide-react";

const OrganizationList = ({ orgs, onEdit, onDelete }) => {
  return (
    <>
      {/* DESKTOP TABLE */}
      <div className="hidden md:block border border-slate-200 rounded-[24px] bg-white shadow-sm overflow-hidden">
        <table className="w-full text-left text-[13px]"> 
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-4 font-bold text-slate-400 uppercase text-[10px] tracking-wider">Name</th>
              <th className="p-4 font-bold text-slate-400 uppercase text-[10px] tracking-wider">Code</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium">
            {orgs?.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-4 font-bold text-slate-900">{o.name}</td>
                <td className="p-4 text-slate-400 font-mono text-[11px]">{o.org_code}</td>
                <td className="p-4 text-right space-x-2">
                  <button onClick={() => onEdit(o)} className="px-4 py-1.5 text-indigo-600 bg-indigo-50 rounded-full font-bold text-xs hover:bg-indigo-600 hover:text-white transition-all">
                    Edit
                  </button>
                  <button onClick={() => onDelete(o)} className="px-4 py-1.5 text-red-600 bg-red-50 rounded-full font-bold text-xs hover:bg-red-600 hover:text-white transition-all">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS */}
      <div className="md:hidden space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Organization List ({orgs?.length})</h3>
        {orgs?.map((o) => (
          <div key={o.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                  <Building2 size={18} />
                </div>
                <div>
                  <p className="font-bold text-slate-900 leading-tight">{o.name}</p>
                  <div className="flex items-center gap-1 text-slate-400 font-mono text-[10px] mt-0.5">
                    <Hash size={10} /> {o.org_code}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-2 pt-3 border-t border-slate-50">
              <button onClick={() => onEdit(o)} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-indigo-50 text-indigo-600 rounded-xl font-bold text-xs">
                <Pencil size={14} /> Edit
              </button>
              <button onClick={() => onDelete(o)} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-red-50 text-red-600 rounded-xl font-bold text-xs">
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default OrganizationList;