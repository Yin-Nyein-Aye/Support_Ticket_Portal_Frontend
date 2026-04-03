import api from "../service/api";

export const fetchTickets = (params) => 
  api.get("/tickets", { params }).then((res) => res.data);

export const fetchTicketById = (id) =>
  api.get(`/tickets/${id}`).then((res) => res.data);

export const createTicket = (ticket) =>
  api.post("/tickets", ticket).then((res) => res.data);

export const assignTicket = (id, data) =>
  api.put(`/tickets/${id}/assign`, data).then((res) => res.data);

export const updateTicket = (id, updates) =>
  api.put(`/tickets/${id}`, updates).then((res) => res.data);

export const deleteTicket = (id) => api.delete(`/tickets/${id}`).then(() => id);