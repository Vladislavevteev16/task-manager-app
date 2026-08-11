import { NavLink } from "react-router-dom";

import {
  Card,
  Tag,
  Typography,
  Button,
  Dropdown,
  Input,
  Select,
  Form,
  type MenuProps,
} from "antd";

import {
  MoreOutlined,
  EditOutlined,
  DeleteOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  InboxOutlined,
  SaveOutlined,
  CloseOutlined,
} from "@ant-design/icons";

import {
  STATUS_LABELS,
  PRIORITY_LABELS,
  STATUSES,
  PRIORITIES,
  type Task as TaskType,
} from "../../../types/task.types";

import { useTask } from "../../../hooks/useTask";

const { Text } = Typography;

import s from "./Task.module.css";

export type TaskProps = {
  task: TaskType;
};

const statusIconMap = {
  todo: <InboxOutlined />,
  in_progress: <ClockCircleOutlined />,
  done: <CheckCircleOutlined />,
};

export const Task = ({ task }: TaskProps) => {
  const {
    isUpdating,
    isEditing,
    isDeleting,
    isDeletingState,
    handleCancelEdit,
    handleDelete,
    handleSaveEdit,
    handleStatusChange,
    handleSetEditTitle,
    handleSetIsEditing,
    handleSetEditDescription,
    handleSetEditStatus,
    handleSetEditPriority,
    editDescription,
    editPriority,
    editStatus,
    editTitle,
  } = useTask(task);

  const statusItems: MenuProps["items"] = [
    {
      key: "todo",
      label: STATUS_LABELS.todo,
      icon: <InboxOutlined />,
      onClick: handleStatusChange("todo"),
    },
    {
      key: "in_progress",
      label: STATUS_LABELS.in_progress,
      icon: <ClockCircleOutlined />,
      onClick: handleStatusChange("in_progress"),
    },
    {
      key: "done",
      label: STATUS_LABELS.done,
      icon: <CheckCircleOutlined />,
      onClick: handleStatusChange("done"),
    },
  ];

  const menuItems: MenuProps["items"] = [
    {
      key: "edit",
      label: "Edit",
      icon: <EditOutlined />,
      onClick: handleSetIsEditing,
    },
    {
      key: "delete",
      label: "Delete",
      icon: <DeleteOutlined />,
      danger: true,
      onClick: handleDelete,
    },
  ];

  if (isEditing) {
    return (
      <Card className={s.card} size="small">
        <Form layout="vertical" onFinish={handleSaveEdit}>
          <Form.Item label="Title">
            <Input
              value={editTitle}
              onChange={handleSetEditTitle}
              placeholder="Task title"
            />
          </Form.Item>

          <Form.Item label="Description">
            <Input.TextArea
              value={editDescription}
              onChange={handleSetEditDescription}
              placeholder="Task description"
              rows={3}
            />
          </Form.Item>

          <div className={s.editRow}>
            <Form.Item label="Status" className={s.editItem}>
              <Select
                value={editStatus}
                onChange={handleSetEditStatus}
                options={STATUSES.map((s) => ({
                  label: STATUS_LABELS[s],
                  value: s,
                }))}
              />
            </Form.Item>

            <Form.Item label="Priority" className={s.editItem}>
              <Select
                value={editPriority}
                onChange={handleSetEditPriority}
                options={PRIORITIES.map((p) => ({
                  label: PRIORITY_LABELS[p],
                  value: p,
                }))}
              />
            </Form.Item>
          </div>

          <div className={s.editActions}>
            <Button
              type="primary"
              icon={<SaveOutlined />}
              htmlType="submit"
              loading={isUpdating}
            >
              Save
            </Button>
            <Button icon={<CloseOutlined />} onClick={handleCancelEdit}>
              Cancel
            </Button>
          </div>
        </Form>
      </Card>
    );
  }

  return (
    <NavLink
      to={`/tasks/${task.id}`}
      state={{ task }}
      style={{ textDecoration: "none" }}
    >
      <Card
        className={s.card}
        hoverable
        size="small"
        actions={[
          <Dropdown menu={{ items: statusItems }} trigger={["click"]}>
            <Button
              type="text"
              size="small"
              icon={statusIconMap[task.status]}
              onClick={(e) => e.preventDefault()}
            >
              {STATUS_LABELS[task.status]}
            </Button>
          </Dropdown>,
          <Dropdown menu={{ items: menuItems }} trigger={["click"]}>
            <Button
              type="text"
              size="small"
              icon={<MoreOutlined />}
              loading={isDeleting || isDeletingState}
              onClick={(e) => e.preventDefault()}
            />
          </Dropdown>,
        ]}
      >
        <div className={s.content}>
          <div className={s.row}>
            <Text strong>{task.title}</Text>
            <Tag>{PRIORITY_LABELS[task.priority]}</Tag>
          </div>
          {task.description && (
            <Text type="secondary" className={s.description}>
              {task.description.length > 120
                ? `${task.description.slice(0, 120)}...`
                : task.description}
            </Text>
          )}
          <Text type="secondary" className={s.date}>
            {new Date(task.createdAt).toLocaleDateString()}
          </Text>
        </div>
      </Card>
    </NavLink>
  );
};
