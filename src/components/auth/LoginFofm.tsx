import { z } from "zod";

import { useNavigate } from "react-router-dom";

import { Form, Input } from "antd";

import { useForm, Controller } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";

import { login, selectAuthProperty } from "../../redux/slices/authSlice";

import s from "./LoginForm.module.css";

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type CredentialsType = z.infer<typeof loginSchema>;

type FormConfigType = {
  defaultValues: CredentialsType;
  mode: "onBlur" | "onChange" | "onSubmit" | "onTouched" | "all";
};

export const LoginForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { isLoading } = useAppSelector(selectAuthProperty);

  const formConfig: FormConfigType = {
    defaultValues: {
      email: "task-manager@example.com",
      password: "password123",
    },
    mode: "onChange",
  };

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
  } = useForm<CredentialsType>({
    resolver: zodResolver(loginSchema),
    defaultValues: formConfig.defaultValues,
    mode: formConfig.mode,
  });

  const handleAuthSubmit = async () => {
    await dispatch(login()).unwrap();
    navigate("/");
  };

  return (
    <div className={s.loginFormContainer}>
      <div className={s.loginForm}>
        <h1 className={isLoading ? s.loading : ""}>Login</h1>
        <Form
          onFinish={handleSubmit(handleAuthSubmit)}
          layout="vertical"
          name="basic"
          autoComplete="off"
        >
          <Form.Item
            label="Email"
            validateStatus={errors.email ? "error" : ""}
            help={errors.email?.message?.toString()}
          >
            <Controller
              control={control}
              name="email"
              render={({ field }) => <Input placeholder="email" {...field} />}
            />
          </Form.Item>
          <Form.Item
            label="Password"
            validateStatus={errors.password ? "error" : ""}
            help={errors.password?.message?.toString()}
          >
            <Controller
              control={control}
              name="password"
              render={({ field }) => (
                <Input type="password" placeholder="password" {...field} />
              )}
            />
          </Form.Item>
          <button className={s.button} type="submit" disabled={!isValid}>
            Log in
          </button>
        </Form>
      </div>
    </div>
  );
};
