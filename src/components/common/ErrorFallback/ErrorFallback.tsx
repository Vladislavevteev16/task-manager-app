import { FrownOutlined } from "@ant-design/icons";

import s from "./ErrorFallback.module.css";

export const ErrorFallback = () => {
  const handleReload = () => window.location.reload();

  return (
    <div className={s.container}>
      <FrownOutlined className={s.icon} />
      <h2 className={s.title}>Что-то пошло не так</h2>
      <button className={s.button} onClick={handleReload}>
        Обновить
      </button>
    </div>
  );
};
