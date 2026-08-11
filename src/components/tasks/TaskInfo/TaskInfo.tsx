import { useLocation, useNavigate, useParams } from "react-router-dom";

import { Card, Descriptions, Tag, Button, Typography, Spin } from "antd";

import { ArrowLeftOutlined } from "@ant-design/icons";

import { useGetTask } from "../../../hooks/useTaskManager";

import type { Task as TaskType } from "../../../types/task.types";

import { STATUS_LABELS, PRIORITY_LABELS } from "../../../types/task.types";

const { Title, Text } = Typography;

import s from "./TaskInfo.module.css";

export const TaskInfo = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const taskFromState = location.state?.task as TaskType | undefined;

  const { id: taskId } = useParams();

  const { data: taskFromQuery, isLoading } = useGetTask(taskId as string);

  const task = taskFromState || taskFromQuery;

  const handleBack = () => navigate("/tasks");

  if (isLoading) {
    return (
      <div className={s.centered}>
        <Spin size="large" />
        <Text>Loading task...</Text>
      </div>
    );
  }

  if (!task) {
    return (
      <div className={s.centered}>
        <Text type="danger">Task not found</Text>
        <br />
        <Button onClick={handleBack}>Back to Tasks</Button>
      </div>
    );
  }

  return (
    <div className={s.container}>
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={handleBack}
        className={s.backBtn}
      >
        Back
      </Button>

      <Card className={s.card}>
        <Title level={2} className={s.title}>
          {task.title}
        </Title>

        <Descriptions bordered column={1} className={s.descriptions}>
          <Descriptions.Item label="ID">
            <Text code className={s.id}>
              {task.id}
            </Text>
          </Descriptions.Item>

          <Descriptions.Item label="Description">
            {task.description || <Text type="secondary">No description</Text>}
          </Descriptions.Item>

          <Descriptions.Item label="Status">
            <Tag>{STATUS_LABELS[task.status]}</Tag>
          </Descriptions.Item>

          <Descriptions.Item label="Priority">
            <Tag className={s.tag}>{PRIORITY_LABELS[task.priority]}</Tag>
          </Descriptions.Item>

          <Descriptions.Item label="Created At">
            {new Date(task.createdAt).toLocaleString("ru-RU", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  );
};
