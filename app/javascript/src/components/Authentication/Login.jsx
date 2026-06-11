import React from "react";

import { useLogin } from "hooks/reactQuery/useAuthApi";

import LoginForm from "./Form/Login";

const Login = () => {
  const { mutate: loginUser } = useLogin();
  const handleSubmit = ({ email, password }) => {
    loginUser({ email, password });
  };

  return (
    <div className="h-screen w-screen">
      <LoginForm handleSubmit={handleSubmit} />
    </div>
  );
};
export default Login;
