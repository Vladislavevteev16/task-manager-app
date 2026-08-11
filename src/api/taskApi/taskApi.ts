import { apiClient } from "./client";

import type {
  Task,
  CreateTaskDto,
  UpdateTaskDto,
} from "../../types/task.types";

const ENDPOINT = "/tasks";

export const taskApi = {
  getTasks: async (): Promise<Task[]> => {
    const { data } = await apiClient.get<Task[]>(ENDPOINT);
    return data;
  },

  getTaskById: async (id: string): Promise<Task> => {
    const { data } = await apiClient.get<Task>(`${ENDPOINT}/${id}`);
    return data;
  },

  createTask: async (task: CreateTaskDto): Promise<Task> => {
    const { data } = await apiClient.post<Task>(ENDPOINT, task);
    return data;
  },

  updateTask: async (id: string, task: UpdateTaskDto): Promise<Task> => {
    const { data } = await apiClient.put<Task>(`${ENDPOINT}/${id}`, task);
    return data;
  },

  patchTask: async (
    id: string,
    updates: Partial<UpdateTaskDto>,
  ): Promise<Task> => {
    const { data } = await apiClient.patch<Task>(`${ENDPOINT}/${id}`, updates);
    return data;
  },

  deleteTask: async (id: string): Promise<void> => {
    await apiClient.delete(`${ENDPOINT}/${id}`);
  },
};
