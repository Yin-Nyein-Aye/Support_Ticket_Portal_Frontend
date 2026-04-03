import StatsHeader from "./StatsHeader";
import FilterBar from "./FilterBar";
import TicketTable from "./TicketTable";

const TicketList = ({
  tickets,
  searchQuery,
  setSearchQuery,
  filters,
  onFilterChange,
  activeIdx,
  onSelectTicket,
}) => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="p-4 flex-1 overflow-hidden flex flex-col">
        <FilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filters={filters}
          onFilterChange={onFilterChange}
          currentFilters={filters}
        />
        <TicketTable
          tickets={tickets}
          activeIdx={activeIdx}
          onSelectTicket={onSelectTicket}
        />
      </div>
    </div>
  );
};

export default TicketList;
