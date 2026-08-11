import { Navigate, Outlet } from "react-router-dom";

import { useAppSelector } from "../../../redux/store/hooks";

import { selectToken } from "../../../redux/slices/authSlice";

export const PublicRoute = () => {
  const token = useAppSelector(selectToken);
  console.log(token);
  return token ? <Navigate to="/tasks" replace /> : <Outlet />;
};
