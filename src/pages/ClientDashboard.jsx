import { useState, useRef, useMemo } from "react";
import NavBar from "../components/client/NavBar";
import TicketSidebar from "../components/client/TicketSidebar";
import ChatPanel from "../components/client/ChatPanel";
import NewTicketModal from "../components/client/NewTicketModal";
import EditTicketModal from "../components/client/EditTicketModal";
import DeleteConfirmModal from "../components/DeleteConfirmModal";
import useRoleGuard from "../hooks/useRoleGuard";
import { useTickets, useCreateTicket, useUpdateTicket, useDeleteTicket } from "../hooks/useTickets";

const ClientDashboard = () => {
  useRoleGuard(2);

  const { data: tickets = [], isLoading } = useTickets();
  const createMutation = useCreateTicket();
  const updateMutation = useUpdateTicket();
  const deleteMutation = useDeleteTicket();

  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    organisation_id: "",
    status: "",
    priority_id: ""
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [ticketToEdit, setTicketToEdit] = useState(null);
  const [isMobileDetailOpen, setIsMobileDetailOpen] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [ticketToDelete, setTicketToDelete] = useState(null);
  const chatEndRef = useRef(null);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
    setActiveIdx(0);
  };

  const filteredTickets = useMemo(() => {
    return tickets.filter(ticket => {
      const matchesSearch = 
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        ticket.reference_number?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = !filters.status || ticket.status === filters.status;
      const matchesPriority = !filters.priority_id || String(ticket.priority_id) === String(filters.priority_id);

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tickets, searchQuery, filters]);

  // Handle mutations
  const handleCreateTicket = (data) => {
    createMutation.mutate(data, { 
      onSuccess: () => { 
        setIsNewModalOpen(false); 
        setActiveIdx(0); 
      } 
    });
  };
  const handleUpdateTicket = (data) => updateMutation.mutate({ id: data.id, updates: data }, { onSuccess: () => setIsEditModalOpen(false) });
  const handleConfirmDelete = () => deleteMutation.mutate(ticketToDelete.id, { onSuccess: () => { setIsDeleteModalOpen(false); setActiveIdx(0); } });

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden bg-slate-50">
      <NavBar 
        onNewTicket={() => setIsNewModalOpen(true)} 
        filterProps={{
          searchQuery,
          setSearchQuery,
          onFilterChange: handleFilterChange,
          currentFilters: filters
        }}
      />

      <main className="flex-1 min-h-0 flex overflow-hidden relative">
        <TicketSidebar
          tickets={filteredTickets}
          isLoading={isLoading}
          activeIdx={activeIdx}
          setActiveIdx={setActiveIdx}
          isMobileDetailOpen={isMobileDetailOpen}
          setIsMobileDetailOpen={setIsMobileDetailOpen}
          onEdit={(t) => { setTicketToEdit(t); setIsEditModalOpen(true); }}
          onDelete={(id) => { setTicketToDelete(tickets.find(t => t.id === id)); setIsDeleteModalOpen(true); }}
          className="w-1/2"
        />
        <ChatPanel
          ticket={filteredTickets[activeIdx] || null}
          replyText={replyText}
          setReplyText={setReplyText}
          chatEndRef={chatEndRef}
          isMobileDetailOpen={isMobileDetailOpen}
          setIsMobileDetailOpen={setIsMobileDetailOpen}
        />
      </main>

      <NewTicketModal 
        isOpen={isNewModalOpen} 
        onClose={() => setIsNewModalOpen(false)} 
        onCreate={handleCreateTicket}
        serverErrors={createMutation.error?.response?.data?.errors}
        isPending={createMutation.isPending} 
      />

      <EditTicketModal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} ticket={ticketToEdit} onUpdate={handleUpdateTicket} />
      <DeleteConfirmModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleConfirmDelete} title={ticketToDelete?.title || "this ticket"} />
    </div>
  );
};

export default ClientDashboard;