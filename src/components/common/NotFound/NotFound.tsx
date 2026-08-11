import { Link } from "react-router-dom";

import { FrownOutlined } from "@ant-design/icons";

import s from "./NotFound.module.css";

export const NotFound = () => (
  <div className={s.container}>
    <FrownOutlined className={s.icon} />
    <h1 className={s.title}>404</h1>
    <h2 className={s.subtitle}>Страница не найдена</h2>
    <Link to="/" className={s.link}>
      Вернуться на главную
    </Link>
  </div>
);
