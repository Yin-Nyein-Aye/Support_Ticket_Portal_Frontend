import { useState, useMemo } from "react";
import DetailAside from "../components/agent/DetailAside";
import OrganizationView from "../components/agent/OrganizationView";
import TicketList from "../components/agent/TicketList";
import AgentListView from "../components/agent/AgentListView";
import { ChevronDown, Loader2, LayoutGrid } from "lucide-react"; // Added LayoutGrid icon
import { useTickets } from "../hooks/useTickets";
import useRoleGuard from "../hooks/useRoleGuard";
import StatsHeader from "../components/agent/StatsHeader";

const AgentDashboard = () => {
  useRoleGuard(1);
  const [activeTab, setActiveTab] = useState("tickets");
  const [activeTicketIdx, setActiveTicketIdx] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    organisation_id: "", 
    status: "",
    priority_id: "",
  });

  const apiParams = useMemo(() => ({
    ...filters,
    keyword: searchQuery 
  }), [filters, searchQuery]);

  const { data: tickets = [], isLoading } = useTickets(apiParams);

  const handleFilterChange = (key, val) => {
    setFilters((prev) => ({ ...prev, [key]: val }));
    setActiveTicketIdx(null); 
  };

  const tabs = [
    { id: "tickets", label: "Tickets" },
    { id: "orgs", label: "Organizations" },
    { id: "agents", label: "Agent List" },
  ];

  const currentTabLabel = tabs.find(t => t.id === activeTab)?.label;

  return (
    <div className="bg-slate-50 flex-1 flex flex-col min-h-0 overflow-hidden font-['DM_Sans']">
      
      {/* 1. Navigation */}
      <nav className="bg-white border-b border-slate-200 px-4 py-2 shrink-0 z-50">
        <div className="max-w-[1600px] mx-auto">
          
          {/* MOBILE VIEW: DROPDOWN */}
          <div className="sm:hidden relative">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-full flex items-center justify-between bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-900"
            >
              <div className="flex items-center gap-2">
                <LayoutGrid className="w-4 h-4 text-indigo-500" />
                <span>{currentTabLabel}</span>
              </div>
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {isMobileMenuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsMobileMenuOpen(false)} />
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 py-2 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => { 
                        setActiveTab(tab.id); 
                        setActiveTicketIdx(null);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full text-left px-5 py-3 text-sm font-bold transition-colors ${
                        activeTab === tab.id ? "bg-indigo-50 text-indigo-600" : "text-slate-500 hover:bg-slate-50"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* DESKTOP VIEW: PILL BUTTONS */}
          <div className="hidden sm:flex items-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setActiveTicketIdx(null); }}
                className={`px-4 py-1.5 text-xs rounded-lg transition-all uppercase tracking-wider ${
                  activeTab === tab.id ? "bg-black text-white shadow-lg shadow-black/10" : "text-slate-400 hover:text-slate-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* 2. Main Content Area */}
      <main className="flex-1 overflow-hidden relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-sm z-[110]">
            <Loader2 className="w-8 h-8 animate-spin text-black" />
          </div>
        )}

        {activeTab === "tickets" && (
          <div className="flex h-full relative">
            <div className={`flex-1 flex flex-col min-w-0 h-full transition-all duration-500 ease-in-out bg-white`}>
              <StatsHeader data={tickets} />
              <TicketList
                tickets={tickets} 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                filters={filters}
                onFilterChange={handleFilterChange}
                activeIdx={activeTicketIdx}
                onSelectTicket={setActiveTicketIdx}
              />
            </div>
            
            <div 
              className={`
                fixed lg:relative inset-y-0 right-0 z-[100] lg:z-10 
                transform transition-all duration-500 ease-in-out
                ${activeTicketIdx !== null ? "translate-x-0 w-full lg:w-[450px] opacity-100" : "translate-x-full w-0 opacity-0"}
              `}
            >
              {activeTicketIdx !== null && tickets[activeTicketIdx] && (
                <DetailAside
                  ticket={tickets[activeTicketIdx]}
                  onClose={() => setActiveTicketIdx(null)}
                />
              )}
            </div>
          </div>
        )}

        {activeTab === "orgs" && <OrganizationView />}
        {activeTab === "agents" && <AgentListView />}
      </main>
    </div>
  );
};

export default AgentDashboard;