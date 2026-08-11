import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { taskApi } from "../api/taskApi/taskApi";

import type { UpdateTaskDto, Status } from "../types/task.types";

const QUERY_KEYS = {
  TASKS: "tasks",
} as const;

export function useTaskManager() {
  const queryClient = useQueryClient();

  const {
    data: tasks = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: [QUERY_KEYS.TASKS],
    queryFn: taskApi.getTasks,
    staleTime: 1000 * 60 * 5,
  });

  const createMutation = useMutation({
    mutationFn: taskApi.createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TASKS] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, task }: { id: string; task: UpdateTaskDto }) =>
      taskApi.updateTask(id, task),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TASKS] });
    },
  });

  const patchMutation = useMutation({
    mutationFn: ({
      id,
      updates,
    }: {
      id: string;
      updates: Partial<UpdateTaskDto>;
    }) => taskApi.patchTask(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TASKS] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: taskApi.deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TASKS] });
    },
  });

  return {
    tasks,
    isLoading,
    error,
    createTask: createMutation.mutateAsync,
    updateTask: updateMutation.mutateAsync,
    patchTask: patchMutation.mutateAsync,
    deleteTask: deleteMutation.mutateAsync,
    changeStatus: (id: string, status: Status) =>
      patchMutation.mutateAsync({ id, updates: { status } }),
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}

export function useGetTask(id: string) {
  return useQuery({
    queryKey: [QUERY_KEYS.TASKS, id],
    queryFn: () => taskApi.getTaskById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
}
