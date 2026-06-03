import React from "react";

import { useLogin } from "hooks/reactQuery/useAuthApi";

import LoginForm from "./Form/Login";

const Login = () => {
  const { mutate: loginUser } = useLogin();
  const handleSubmit = values => {
    loginUser({
      email: values.email,
      password: values.password,
    });
  };

  return (
    <div className="h-screen w-screen">
      <LoginForm handleSubmit={handleSubmit} />
    </div>
  );
};
export default Login;
