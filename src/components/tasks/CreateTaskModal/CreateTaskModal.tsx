import { z } from "zod";

import { Form, Input, Select } from "antd";

import { useForm, Controller } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useAppDispatch } from "../../../redux/store/hooks";

import { useTaskManager } from "../../../hooks/useTaskManager";

import { closeCreateModal } from "../../../redux/slices/uiSlice";

import { STATUSES, PRIORITIES } from "../../../types/task.types";

import s from "./CreateTaskModal.module.css";

const createTaskSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(100, "Title must be at most 100 characters"),
  description: z.string().min(1, "Description is required"),
  status: z.enum(STATUSES),
  priority: z.enum(PRIORITIES),
});

export type CreateTaskFormValues = z.infer<typeof createTaskSchema>;

export const CreateTaskModal = () => {
  const dispatch = useAppDispatch();

  const { createTask, isCreating } = useTaskManager();

  const handleCloseModal = () => dispatch(closeCreateModal());

  const {
    control,
    handleSubmit,
    formState: { isValid, errors, isSubmitting },
    reset,
  } = useForm<CreateTaskFormValues>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: "",
      description: "",
      status: STATUSES[0],
      priority: PRIORITIES[1],
    },
    mode: "onChange",
  });

  const handleCreateTask = async (data: CreateTaskFormValues) => {
    const dataWithDate = { ...data, createdAt: new Date().toISOString() };

    try {
      await createTask(dataWithDate);
      handleCloseModal();
      reset();
    } catch (e) {
      console.error("Failed to create task:", e);
    }
  };

  const isLoading = isCreating || isSubmitting;

  const statusOptions = STATUSES.map((status) => ({
    label: status.replace("_", " ").toUpperCase(),
    value: status,
  }));

  const priorityOptions = PRIORITIES.map((priority) => ({
    label: priority.toUpperCase(),
    value: priority,
  }));

  return (
    <div className={s.modalForm}>
      <h2>Create New Task</h2>

      <Form
        onFinish={handleSubmit(handleCreateTask)}
        layout="vertical"
        name="createTask"
        autoComplete="off"
      >
        <Form.Item
          label="Title"
          validateStatus={errors.title ? "error" : ""}
          help={errors.title?.message?.toString()}
        >
          <Controller
            control={control}
            name="title"
            render={({ field }) => (
              <Input placeholder="Enter task title" {...field} />
            )}
          />
        </Form.Item>

        <Form.Item
          label="Description"
          validateStatus={errors.description ? "error" : ""}
          help={errors.description?.message?.toString()}
        >
          <Controller
            control={control}
            name="description"
            render={({ field }) => (
              <Input placeholder="Enter task description" {...field} />
            )}
          />
        </Form.Item>

        <div className={s.row}>
          <Form.Item
            label="Status"
            className={s.halfWidth}
            validateStatus={errors.status ? "error" : ""}
            help={errors.status?.message?.toString()}
          >
            <Controller
              control={control}
              name="status"
              render={({ field }) => (
                <Select
                  {...field}
                  placeholder="Select status"
                  getPopupContainer={(trigger) => trigger.parentNode}
                  options={statusOptions}
                />
              )}
            />
          </Form.Item>

          <Form.Item
            label="Priority"
            className={s.halfWidth}
            validateStatus={errors.priority ? "error" : ""}
            help={errors.priority?.message?.toString()}
          >
            <Controller
              control={control}
              name="priority"
              render={({ field }) => (
                <Select
                  {...field}
                  getPopupContainer={(trigger) => trigger.parentNode}
                  placeholder="Select priority"
                  options={priorityOptions}
                />
              )}
            />
          </Form.Item>
        </div>

        <div className={s.actions}>
          <button
            className={s.cancelButton}
            type="button"
            onClick={handleCloseModal}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            className={s.submitButton}
            type="submit"
            disabled={!isValid || isLoading}
          >
            {isLoading ? "Creating..." : "Create Task"}
          </button>
        </div>
      </Form>
    </div>
  );
};
