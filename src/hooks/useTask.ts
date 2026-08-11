import { useState, type ChangeEvent } from "react";

import { useTaskManager } from "./useTaskManager";

import {
  STATUS_LABELS,
  type Status,
  type Task,
  type Priority,
} from "../types/task.types";

import { message } from "antd";

type MenuClickEvent = {
  key: string;
  keyPath: string[];
  item: React.ReactInstance;
  domEvent: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>;
};

export const useTask = (task: Task) => {
  const { deleteTask, changeStatus, updateTask, isDeleting, isUpdating } =
    useTaskManager();

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isDeletingState, setIsDeletingState] = useState<boolean>(false);

  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);
  const [editStatus, setEditStatus] = useState<Status>(task.status);
  const [editPriority, setEditPriority] = useState(task.priority);

  const handleDelete = async (e: MenuClickEvent) => {
    e.domEvent.stopPropagation();
    try {
      setIsDeletingState(true);
      await deleteTask(task.id);
      message.success("Task deleted");
    } catch {
      message.error("Failed to delete");
    } finally {
      setIsDeletingState(false);
    }
  };

  const handleStatusChange =
    (newStatus: Status) => async (e: MenuClickEvent) => {
      e.domEvent.stopPropagation();
      try {
        await changeStatus(task.id, newStatus);
        message.success(`Status: ${STATUS_LABELS[newStatus]}`);
      } catch {
        message.error("Failed to update status");
      }
    };

  const handleSaveEdit = async () => {
    try {
      await updateTask({
        id: task.id,
        task: {
          title: editTitle,
          description: editDescription,
          status: editStatus,
          priority: editPriority,
        },
      });
      message.success("Task updated");
      setIsEditing(false);
    } catch {
      message.error("Failed to update");
    }
  };

  const handleCancelEdit = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditStatus(task.status);
    setEditPriority(task.priority);
    setIsEditing(false);
  };

  const handleSetEditTitle = (e: ChangeEvent<HTMLInputElement>) =>
    setEditTitle(e.target.value);

  const handleSetIsEditing = (e: MenuClickEvent) => {
    e.domEvent.preventDefault();
    setIsEditing(true);
  };

  const handleSetEditDescription = (e: ChangeEvent<HTMLTextAreaElement>) =>
    setEditDescription(e.target.value);

  const handleSetEditStatus = (status: Status) => setEditStatus(status);

  const handleSetEditPriority = (priority: Priority) =>
    setEditPriority(priority);

  return {
    isEditing,
    isDeleting,
    isUpdating,
    handleCancelEdit,
    handleSaveEdit,
    handleStatusChange,
    handleDelete,
    handleSetEditTitle,
    handleSetEditDescription,
    handleSetIsEditing,
    handleSetEditStatus,
    handleSetEditPriority,
    isDeletingState,
    editTitle,
    editDescription,
    editPriority,
    editStatus,
  };
};
