import { Modal } from "antd";

import { useNavigate } from "react-router-dom";

interface UseLogoutProps {
  icon?: React.ReactNode;
}

export const useLogout = ({ icon }: UseLogoutProps = {}) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Modal.confirm({
      title: "Выход из системы",
      icon: icon,
      content: "Вы уверены, что хотите выйти?",
      okText: "Да",
      cancelText: "Отмена",
      onOk: () => {
        localStorage.removeItem("token");
        navigate("/login");
      },
    });
  };

  return { handleLogout };
};
