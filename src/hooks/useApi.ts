import { useQuery, useMutation, useQueryClient, UseQueryOptions } from "@tanstack/react-query";
import { clientsApi, projectsApi, tasksApi, timeEntriesApi } from "../api/endpoints";
import type { Client, Project, Task, TimeEntry, PaginationParams } from "../api/types";

export function useClients(params?: PaginationParams, options?: Partial<UseQueryOptions<Client[], Error>>) {
  return useQuery<Client[], Error>({
    queryKey: ["clients", params],
    queryFn: () => clientsApi.getAll(params),
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useProjects(clientId: number, params?: PaginationParams, options?: Partial<UseQueryOptions<Project[], Error>>) {
  return useQuery<Project[], Error>({
    queryKey: ["projects", clientId, params],
    queryFn: () => projectsApi.getByClientId(clientId, params),
    enabled: !!clientId,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useTasks(projectId: number, params?: PaginationParams, options?: Partial<UseQueryOptions<Task[], Error>>) {
  return useQuery<Task[], Error>({
    queryKey: ["tasks", projectId, params],
    queryFn: () => tasksApi.getByProjectId(projectId, params),
    enabled: !!projectId,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useTimeEntries(params?: PaginationParams, options?: Partial<UseQueryOptions<TimeEntry[], Error>>) {
  return useQuery<TimeEntry[], Error>({
    queryKey: ["time-entries", params],
    queryFn: () => timeEntriesApi.getAll(params),
    staleTime: 2 * 60 * 1000,
    ...options,
  });
}

export function useCreateTimeEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: timeEntriesApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["time-entries"] });
    },
  });
}

export function useUpdateTimeEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => timeEntriesApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["time-entries"] });
    },
  });
}

export function useDeleteTimeEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: timeEntriesApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["time-entries"] });
    },
  });
}
