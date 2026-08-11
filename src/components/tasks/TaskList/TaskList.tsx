import { Spin, Button, Typography, Tag, Input } from "antd";

import {
  SearchOutlined,
  InboxOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";

import { Task } from "../Task";

import { STATUS_LABELS, STATUSES } from "../../../types/task.types";

import { useTaskList } from "../../../hooks/useTaskList";

import s from "./TaskList.module.css";

const { Text } = Typography;

const statusIconMap = {
  todo: <InboxOutlined />,
  in_progress: <ClockCircleOutlined />,
  done: <CheckCircleOutlined />,
};

const statusColorMap = {
  todo: "default",
  in_progress: "processing",
  done: "success",
} as const;

export const TaskList = () => {
  const {
    tasks,
    isLoading,
    error,
    handleChangeSearchQuery,
    handleSetStatusFilter,
    searchQuery,
    sortedTasks,
    stats,
    statusFilter,
  } = useTaskList();

  if (isLoading) {
    return (
      <div className={s.centered}>
        <Spin size="large" />
        <Text>Loading...</Text>
      </div>
    );
  }

  if (error) {
    return (
      <div className={s.centered}>
        <Text type="danger">Error: {error.message}</Text>
        <Button onClick={() => window.location.reload()}>Retry</Button>
      </div>
    );
  }

  return (
    <div className={s.container}>
      <div className={s.header}>
        <h1 className={s.title}>Tasks</h1>

        <div className={s.controls}>
          <Input
            placeholder="Search..."
            prefix={<SearchOutlined />}
            value={searchQuery}
            onChange={handleChangeSearchQuery}
            allowClear
            className={s.search}
          />
        </div>
      </div>

      <div className={s.filters}>
        <div className={s.tags}>
          <Tag
            className={`${s.tag} ${statusFilter === "all" ? s.active : ""}`}
            onClick={() => handleSetStatusFilter("all")}
          >
            All ({stats.total})
          </Tag>
          {STATUSES.map((status) => (
            <Tag
              key={status}
              className={`${s.tag} ${statusFilter === status ? s.active : ""}`}
              onClick={() => handleSetStatusFilter(status)}
              color={
                statusFilter === status ? statusColorMap[status] : undefined
              }
            >
              {statusIconMap[status]} {STATUS_LABELS[status]} ({stats[status]})
            </Tag>
          ))}
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className={s.empty}>
          <InboxOutlined className={s.icon} />
          <h3>No tasks</h3>
        </div>
      ) : sortedTasks.length === 0 ? (
        <div className={s.empty}>
          <SearchOutlined className={s.icon} />
          <h3>No results</h3>
        </div>
      ) : (
        <div className={s.list}>
          {sortedTasks.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
};
