import { apiRequest, buildQueryString } from "./client";
import { Client, Project, Task, TimeEntry, PaginationParams } from "./types";

export const clientsApi = {
  getAll: (params?: PaginationParams) => apiRequest<Client[]>(`/clients${buildQueryString(params || {})}`),

  getById: (id: number) => apiRequest<Client>(`/clients/${id}`),
};

export const projectsApi = {
  getByClientId: (clientId: number, params?: PaginationParams) => apiRequest<Project[]>(`/clients/${clientId}/projects${buildQueryString(params || {})}`),

  getById: (id: number) => apiRequest<Project>(`/projects/${id}`),
};

export const tasksApi = {
  getByProjectId: (projectId: number, params?: PaginationParams) => apiRequest<Task[]>(`/projects/${projectId}/tasks${buildQueryString(params || {})}`),

  getById: (id: number) => apiRequest<Task>(`/tasks/${id}`),
};

export const timeEntriesApi = {
  getAll: (params?: PaginationParams) => apiRequest<TimeEntry[]>(`/time-entries${buildQueryString(params || {})}`),

  getById: (id: number) => apiRequest<TimeEntry>(`/time-entries/${id}`),

  create: (data: Omit<TimeEntry, "id" | "userId" | "createdAt" | "updatedAt">) =>
    apiRequest<TimeEntry>("/time-entries", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id: number, data: Omit<TimeEntry, "id" | "userId" | "createdAt" | "updatedAt">) =>
    apiRequest<TimeEntry>(`/time-entries/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (id: number) =>
    apiRequest<{ message: string }>(`/time-entries/${id}`, {
      method: "DELETE",
    }),
};
