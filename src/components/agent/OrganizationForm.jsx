import React from 'react';

const OrganizationForm = ({ onSubmit, successMsg, errorMsg, isPending }) => {
  return (
    <div className="w-full lg:w-1/3 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-slate-100 bg-white z-10">
      <h2 className="text-xl font-bold mb-4">Register Organization</h2>

      <div className="mb-4">
        {successMsg && (
          <div className="p-3 mb-3 text-sm font-medium text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-xl animate-in fade-in slide-in-from-top-1 duration-300">
            {successMsg}
          </div>
        )}
        {errorMsg && (
          <div className="p-3 mb-3 text-sm font-medium text-red-600 bg-red-50 border border-red-100 rounded-xl animate-in fade-in duration-300">
            {errorMsg}
          </div>
        )}
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <input
          name="orgName"
          type="text"
          required
          placeholder="Organization name"
          className="w-full border border-slate-200 p-3 rounded-xl outline-none transition-all focus:ring-2 focus:ring-black"
          disabled={isPending}
        />
        <button 
          type="submit"
          disabled={isPending}
          className="w-full bg-black text-white py-3 rounded-xl hover:opacity-90 disabled:bg-slate-400 transition-all font-bold shadow-sm"
        >
          {isPending ? "Creating..." : "Create Organization"}
        </button>
      </form>
    </div>
  );
};

export default OrganizationForm;