export type Status = "todo" | "in_progress" | "done";
export type Priority = "low" | "medium" | "high";

export type Task = {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  createdAt: string;
};

export type CreateTaskDto = Omit<Task, "id" | "createdAt">;
export type UpdateTaskDto = Partial<CreateTaskDto>;

export const STATUSES: Status[] = ["todo", "in_progress", "done"];
export const PRIORITIES: Priority[] = ["low", "medium", "high"];

export const STATUS_LABELS: Record<Status, string> = {
  todo: "К выполнению",
  in_progress: "В работе",
  done: "Выполнено",
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Низкий",
  medium: "Средний",
  high: "Высокий",
};
