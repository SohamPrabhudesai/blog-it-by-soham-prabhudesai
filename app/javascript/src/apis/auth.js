import axios from "axios";

const signup = payload => axios.post("/users", { user: payload });

const login = async payload => {
  const response = await axios.post("/session", {
    login: payload,
  });

  return response;
};

const logout = () => {
  axios.delete("/session");
};

const authApi = { signup, login, logout };

export default authApi;
