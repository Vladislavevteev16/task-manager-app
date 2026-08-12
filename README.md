# Task Manager App

Приложение для управления задачами, реализованное на React и TypeScript. Пользователь может авторизоваться, просматривать список задач, создавать, редактировать и удалять задачи, менять их статус, использовать поиск и фильтрацию. В качестве backend-заглушки используется json-server.

## Запуск

# 1. Клонировать репозиторий

git clone https://github.com/Vladislavevteev16/task-manager-app.git

# 2. Перейти в папку проекта

cd task-manager-app

# 3. Установить зависимости

npm i

# 4. Запустить проект (frontend + json-server)

npm run dev:all

- **Frontend:** http://localhost:5173
- **REST API:** http://localhost:3001
- **Данные mock-сервера:** `db.json`

## Стек технологий

**Основной стек**  
React, TypeScript, Vite, React Router

**Работа с состоянием**  
Redux Toolkit, React Redux, TanStack Query, Axios, json-server

**Формы и валидация**  
React Hook Form, Zod, @hookform/resolvers

**UI**  
Ant Design, Ant Design Icons, CSS Modules, normalize.css

**Инструменты разработки**  
ESLint, Prettier, Husky, lint-staged, Commitlint, Concurrently

## Структура проекта

```
src/
api/
    authMockApi/         Эмуляция авторизации
    taskApi/             CRUD-операции с задачами
components/
    auth/                Компоненты авторизации
    common/              Layout, ErrorBoundary, роуты
    tasks/               Компоненты для работы с задачами
hooks/                   useLogout, useTask, useTaskList, useTaskManager, useDebounce
pages/
    LoginPage/           Страница авторизации
    TasksPage/           Страница со списком задач
redux/
    slices/              Redux-слайсы (auth, filters, modal)
    store/               Настройка store
types/                   TypeScript-типы (task.types.ts)
App.tsx                  Корневой компонент
main.tsx                 Точка входа
```

## API

- `GET /tasks` — получить список задач
- `GET /tasks/:id` — получить задачу по ID
- `POST /tasks` — создать задачу
- `PUT /tasks/:id` — обновить задачу
- `PATCH /tasks/:id` — частично обновить задачу
- `DELETE /tasks/:id` — удалить задачу

## Принятые технические решения

- **React Query** — управление серверными данными (кеширование, синхронизация)
- **Redux Toolkit** — управление клиентским состоянием (авторизация, фильтры, UI)
- **React Hook Form + Zod** — валидация форм
- **ErrorBoundary** — обработка ошибок рендеринга
- **PublicRoute / ProtectedRoute** — разделение публичных и приватных маршрутов

## Авторизация

Токен генерируется через `authMockApi` и сохраняется в `localStorage`. При перезагрузке страницы состояние восстанавливается из `localStorage`, что позволяет пользователю оставаться авторизованным.