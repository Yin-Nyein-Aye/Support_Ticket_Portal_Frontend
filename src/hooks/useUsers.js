import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchUsers,
  fetchUserById,
  createUser,
  updateUser,
  deleteUser,
  fetchAgents, 
  assignAgent
} from "../api/user";

// ✅ GET ALL USERS
export const useUsers = () =>
  useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

// ✅ GET ONE USER
export const useUser = (id) =>
  useQuery({
    queryKey: ["users", id],
    queryFn: () => fetchUserById(id),
    enabled: !!id,
  });

// ✅ CREATE USER
export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUser,

    onMutate: async (newUser) => {
      await queryClient.cancelQueries({ queryKey: ["users"] });

      const previous = queryClient.getQueryData(["users"]);

      queryClient.setQueryData(["users"], (old = []) => [
        ...old,
        { id: Date.now(), ...newUser },
      ]);

      return { previous };
    },

    onError: (err, newUser, context) => {
      queryClient.setQueryData(["users"], context.previous);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};

// ✅ UPDATE USER
export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates }) => updateUser(id, updates),

    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: ["users"] });

      const previous = queryClient.getQueryData(["users"]);

      queryClient.setQueryData(["users"], (old = []) =>
        old.map((u) =>
          u.id === variables.id ? { ...u, ...variables.updates } : u
        )
      );

      return { previous };
    },

    onError: (err, variables, context) => {
      queryClient.setQueryData(["users"], context.previous);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};

// ✅ DELETE USER
export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUser,

    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["users"] });

      const previous = queryClient.getQueryData(["users"]);

      queryClient.setQueryData(["users"], (old = []) =>
        old.filter((u) => u.id !== id)
      );

      return { previous };
    },

    onError: (err, id, context) => {
      queryClient.setQueryData(["users"], context.previous);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};

export const useAgents = () =>
  useQuery({
    queryKey: ["agents"],
    queryFn: fetchAgents,
  });

export const useAssignAgent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: assignAgent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["agents"] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};