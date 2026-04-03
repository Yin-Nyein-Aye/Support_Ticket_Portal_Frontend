import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchOrganizations,
  fetchOrganizationById,
  createOrganization,
  updateOrganization,
  deleteOrganization,
} from "../api/organization";

export const useOrganizations = () =>
  useQuery({
    queryKey: ["organizations"],
    queryFn: fetchOrganizations,
  });

// ✅ Fixed: Object syntax for specific ID
export const useOrganization = (id) =>
  useQuery({
    queryKey: ["organizations", id],
    queryFn: () => fetchOrganizationById(id),
    enabled: !!id, // Only run if ID exists
  });

export const useCreateOrganization = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOrganization,
    onMutate: async (newOrganization) => {
      await queryClient.cancelQueries({ queryKey: ["organizations"] });
      const previous = queryClient.getQueryData(["organizations"]);

      queryClient.setQueryData(["organizations"], (old) => [
        ...old,
        { id: Date.now(), ...newOrganization },
      ]);
      return { previous };
    },onSuccess: (newOrg) => {
    queryClient.setQueryData(["organizations"], (old = []) => [...old, newOrg]);
    queryClient.invalidateQueries(["organizations"]);
  },
    onError: (err, newOrganization, context) => {
      queryClient.setQueryData(["organizations"], context.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
    },
  });
};

export const useUpdateOrganization = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates }) => updateOrganization(id, updates),
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: ["organizations"] });
      const previous = queryClient.getQueryData(["organizations"]);

      queryClient.setQueryData(["organizations"], (old) =>
        old.map((t) =>
          t.id === variables.id ? { ...t, ...variables.updates } : t
        )
      );
      return { previous };
    }
    ,onSuccess: () => {
    queryClient.invalidateQueries(["organizations"]);
    
  },
    onError: (err, variables, context) => {
      queryClient.setQueryData(["organizations"], context.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
    },
  });
};

export const useDeleteOrganization = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: deleteOrganization,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["organizations"] });
      const previous = queryClient.getQueryData(["organizations"]);

      queryClient.setQueryData(["organizations"], (old) =>
        old.filter((t) => t.id !== id)
      );
      return { previous };
    },
    onError: (err, id, context) => {
      queryClient.setQueryData(["organizations"], context.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
    },
  });
};