import { LoginForm } from "../../components/auth/LoginFofm";

import s from "./LoginPage.module.css";

export const LoginPage = () => {
  return (
    <div className={s.loginContainer}>
      <LoginForm />
    </div>
  );
};
