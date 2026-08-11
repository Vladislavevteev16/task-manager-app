import { Link, NavLink } from "react-router-dom";
import { useAppDispatch } from "../../../redux/store/hooks";

import { Layout as AntLayout, Button } from "antd";

import {
  LogoutOutlined,
  PlusOutlined,
  ExclamationCircleOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";

import { useLogout } from "../../../hooks/useLogout";

import { openCreateModal } from "../../../redux/slices/uiSlice";

import s from "./Header.module.css";

const { Header: AntHeader } = AntLayout;

export const Header = () => {
  const dispatch = useAppDispatch();

  const { handleLogout } = useLogout({ icon: <ExclamationCircleOutlined /> });

  const handleOpenCreateModal = () => dispatch(openCreateModal());

  return (
    <AntHeader className={s.header}>
      <div className={s.container}>
        <Link to="/" className={s.logo}>
          Task Manager
        </Link>
        <div className={s.actions}>
          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              `${s.navLink} ${isActive ? s.activeNavLink : ""}`
            }
          >
            <UnorderedListOutlined />
            <span>Tasks</span>
          </NavLink>

          <Button
            className={s.createTaskButton}
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleOpenCreateModal}
          >
            Create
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
