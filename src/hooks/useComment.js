import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchComments,
  fetchCommentById,
  createComment,
  updateComment,
  deleteComment,
} from "../api/comment"; // Ensure this path and filename are correct

export const useComments = (ticketId) =>
  useQuery({
    queryKey: ["comments", ticketId],
    queryFn: () => fetchComments(ticketId),
    enabled: !!ticketId,
    select: (res) => {
      // Handles Laravel Resource wrapping {"data": [...]}
      const data = res?.data || res || [];
      return Array.isArray(data) ? data : [];
    },
  });

export const useCreateComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ ticketId, comment }) => createComment(ticketId, comment),
    onSuccess: (data, variables) => {
      // Refresh the specific ticket's comment list
      queryClient.invalidateQueries({
        queryKey: ["comments", variables.ticketId],
      });
    },
  });
};

export const useUpdateComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates }) => updateComment(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
    },
  });
};

export const useDeleteComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => deleteComment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
    },
  });
};