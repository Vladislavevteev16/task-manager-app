import { Link } from "react-router-dom";

import { Layout as AntLayout, Button } from "antd";

import {
  LogoutOutlined,
  PlusOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";

import { useLogout } from "../../../hooks/useLogout";

import s from "./Header.module.css";

const { Header: AntHeader } = AntLayout;

export const Header = () => {
  const { handleLogout } = useLogout({ icon: <ExclamationCircleOutlined /> });
  
  return (
    <AntHeader className={s.header}>
      <div className={s.container}>
        <Link to="/" className={s.logo}>
          Task Manager
        </Link>
        <div className={s.actions}>
          <Link to="/tasks">
            <Button type="text" className={s.tasksLink}>
              Задачи
            </Button>
          </Link>

          <Button
            className={s.createTaskButton}
            type="primary"
            icon={<PlusOutlined />}
          >
            Создать
          </Button>

          <Button
            type="text"
            icon={<LogoutOutlined />}
            className={s.logoutButton}
            onClick={handleLogout}
          />
        </div>
      </div>
    </AntHeader>
  );
};
