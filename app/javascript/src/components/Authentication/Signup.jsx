import React from "react";

import { useCreateUser } from "hooks/reactQuery/useAuthApi";

import SignupForm from "./Form/Signup";

const Signup = () => {
  const { mutate: createUser } = useCreateUser();
  const handleSubmit = values => {
    createUser({
      name: values.name,
      email: values.email,
      password: values.password,
      password_confirmation: values.password_confirmation,
      organisation_id: 1,
    });
  };

  return (
    <div className="h-screen w-screen">
      <SignupForm handleSubmit={handleSubmit} />
    </div>
  );
};
export default Signup;
