import { useMemo, type ChangeEvent } from "react";

import {
  selectSearchQuery,
  selectStatusFilter,
  setSearchQuery,
  setStatusFilter,
} from "../redux/slices/uiSlice";

import { useAppDispatch, useAppSelector } from "../redux/store/hooks";

import { useTaskManager } from "./useTaskManager";

import { STATUSES, type Status } from "../types/task.types";

export const useTaskList = () => {
  const dispatch = useAppDispatch();
  const { tasks, isLoading, error } = useTaskManager();

  const statusFilter = useAppSelector(selectStatusFilter);
  const searchQuery = useAppSelector(selectSearchQuery);

  const filteredTasks = useMemo(() => {
    let result = tasks;

    if (statusFilter !== "all") {
      result = result.filter((task) => task.status === statusFilter);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query),
      );
    }

    return result;
  }, [tasks, statusFilter, searchQuery]);

  const sortedTasks = useMemo(() => {
    return [...filteredTasks].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [filteredTasks]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const byStatus = STATUSES.reduce(
      (acc, status) => {
        acc[status] = tasks.filter((t) => t.status === status).length;
        return acc;
      },
      {} as Record<(typeof STATUSES)[number], number>,
    );

    return { total, ...byStatus };
  }, [tasks]);

  const handleChangeSearchQuery = (e: ChangeEvent<HTMLInputElement>) =>
    dispatch(setSearchQuery(e.target.value));

  const handleSetStatusFilter = (type: Status | "all") =>
    dispatch(setStatusFilter(type));

  return {
    tasks,
    isLoading,
    error,
    statusFilter,
    searchQuery,
    filteredTasks,
    sortedTasks,
    stats,
    handleChangeSearchQuery,
    handleSetStatusFilter,
  };
};
