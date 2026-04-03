import api from "../service/api";

export const fetchComments = (ticketId) =>
  api.get(`/tickets/${ticketId}/comments`).then((res) => res.data);

export const fetchCommentById = (id) =>
  api.get(`/comments/${id}`).then((res) => res.data);

export const createComment = (ticketId, comment) =>
  api.post(`/tickets/${ticketId}/comments`, comment).then((res) => res.data);

export const updateComment = (id, updates) =>
  api.put(`/comments/${id}`, updates).then((res) => res.data);

export const deleteComment = (id) =>
  api.delete(`/comments/${id}`).then(() => id);
