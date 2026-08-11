import { Modal } from "antd";

import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../redux/store/hooks";

import { logout } from "../redux/slices/authSlice";

interface UseLogoutProps {
  icon?: React.ReactNode;
}

export const useLogout = ({ icon }: UseLogoutProps = {}) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    Modal.confirm({
      title: "Выход из системы",
      icon: icon,
      content: "Вы уверены, что хотите выйти?",
      okText: "Да",
      cancelText: "Отмена",
      onOk: () => {
        localStorage.removeItem("token");
        dispatch(logout());
        navigate("/login");
      },
    });
  };

  return { handleLogout };
};
