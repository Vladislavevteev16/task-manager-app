import { Outlet } from "react-router-dom";

import { Layout as AntLayout, Button } from "antd";

import { GithubOutlined } from "@ant-design/icons";

import { ModalWrapper } from "../ModalWrapper";

import { Header } from "../Header";

import { CreateTaskModal } from "@/components/tasks/CreateTaskModal";

const { Content, Footer } = AntLayout;

import s from "./Layout.module.css";

const GITHUB_LINK = "https://github.com/Vladislavevteev16/task-manager-app";

export const Layout = () => {
  return (
    <AntLayout className={s.layout}>
      <Header />
      <Content className={s.content}>
        <div className={s.container}>
          <Outlet />
        </div>
      </Content>
      <ModalWrapper>
        <CreateTaskModal />
      </ModalWrapper>
      <Footer className={s.footer}>
        <Button
          className={s.githubButton}
          type="link"
          icon={<GithubOutlined />}
          href={GITHUB_LINK}
          target="_blank"
        ></Button>
      </Footer>
    </AntLayout>
  );
};
