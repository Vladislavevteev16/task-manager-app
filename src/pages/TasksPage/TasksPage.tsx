import { TaskList } from "../../components/tasks/TaskList";

import s from "./TasksPage.module.css";

export const TasksPage = () => {
  return (
    <div className={s.taskPageContainer}>
      <TaskList />
    </div>
  );
};
