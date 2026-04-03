import { Search, X } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import { useOrganizations } from "../../hooks/useOrganization";

const FilterBar = ({ 
  searchQuery, 
  setSearchQuery, 
  onFilterChange, 
  currentFilters,
  showOrgFilter = true,
  isNavMode = false 
}) => {
  const { data: orgs } = useOrganizations();
  const [localSearch, setLocalSearch] = useState(searchQuery || "");

  const [filters, setLocalFilters] = useState({
    org: currentFilters?.organisation_id || "",
    status: currentFilters?.status || "",
    priority: currentFilters?.priority_id || "",
  });

  useEffect(() => {
    if (currentFilters) {
      setLocalFilters({
        org: currentFilters.organisation_id !== undefined ? String(currentFilters.organisation_id) : "",
        status: currentFilters.status || "",
        priority: currentFilters.priority_id !== undefined ? String(currentFilters.priority_id) : ""
      });
    }
  }, [currentFilters]);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);
  
  const organizationOptions = useMemo(() => {
    const base = [{ id: "", name: "All Organizations" }];
    const dataArray = Array.isArray(orgs) ? orgs : (orgs?.data || []);
    return [...base, ...dataArray.map(o => ({ ...o, id: String(o.id) }))];
  }, [orgs]);

  const statuses = [
    { id: "", name: "All Statuses" },
    { id: "open", name: "Open" },
    { id: "in_progress", name: "In Progress" },
    { id: "resolved", name: "Resolved" },
  ];

  const priorities = [
    { id: "", name: "All Priorities" },
    { id: "1", name: 'Pending' },
    { id: "2", name: 'Low' },
    { id: "3", name: 'Normal' },
    { id: "4", name: 'High' },
    { id: "5", name: 'Critical' },
  ];

  const hasActiveFilters = filters.org !== "" || filters.status !== "" || filters.priority !== "" || searchQuery !== "";

  const handleUpdate = (key, field, val) => {
    const processedVal = (field === "organisation_id" || field === "priority_id") && val !== "" 
      ? Number(val) 
      : val;

    setLocalFilters(prev => ({ ...prev, [key]: val })); 
    
    onFilterChange(field, processedVal); 
  };

  const resetAll = () => {
    setLocalFilters({ org: "", status: "", priority: ""});
    setSearchQuery("");
    onFilterChange("organisation_id", "");
    onFilterChange("status", "");
    onFilterChange("priority_id", "");
    onFilterChange("keyword", "");
  };

  const handleSearch = () => {
    setSearchQuery(localSearch);
    onFilterChange("keyword", localSearch);
  };

  const selectClass = `w-full lg:w-auto min-w-[140px] px-3 py-2 border border-[#e2ecf3] rounded-full text-[11px] font-bold text-slate-600 outline-none transition-all focus:border-[#1e6f9f] focus:ring-2 focus:ring-[#1e6f9f]/10 appearance-none bg-white bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2214%22 height=%2214%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%236f8aac%22 stroke-width=%222.5%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%226 9 12 15 18 9%22></polyline></svg>')] bg-no-repeat bg-[position:right_12px_center] cursor-pointer hover:bg-slate-50`;

  return (
    <div className={`w-full ${isNavMode ? "" : "mb-6"}`}>
      <div className={`flex flex-col xl:flex-row items-center gap-3 ${isNavMode ? "" : "bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm"}`}>
        
        {/* Search Bar */}
        <div className="relative w-full xl:flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6f8aac]" />
          <input
            type="text"
            placeholder="Search tickets..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className={`w-full border border-[#e2ecf3] rounded-full py-2 pl-11 pr-20 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/10 transition-all ${isNavMode ? "bg-slate-50" : "bg-[#f8fafc]"}`}
          />
          <button
            onClick={handleSearch}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-black text-white text-[10px] px-3 py-1.5 rounded-full font-bold hover:bg-slate-800 transition-colors"
          >
            Search
          </button>
        </div>

        {/* Filter Selects Wrapper */}
        <div className="flex flex-wrap items-center gap-2 w-full xl:w-auto">
          {showOrgFilter && (
            <select 
              value={filters.org} 
              onChange={(e) => handleUpdate("org", "organisation_id", e.target.value)}
              className={selectClass}
            >
              {organizationOptions.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select>
          )}

          <select 
            value={filters.status} 
            onChange={(e) => handleUpdate("status", "status", e.target.value)}
            className={selectClass}
          >
            {statuses.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>

          <select 
            value={filters.priority} 
            onChange={(e) => handleUpdate("priority", "priority_id", e.target.value)}
            className={selectClass}
          >
            {priorities.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>

          {hasActiveFilters && (
            <button 
              onClick={resetAll}
              className="flex items-center justify-center w-8 h-8 text-red-500 hover:bg-red-50 rounded-full transition-all shrink-0"
              title="Reset Filters"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;