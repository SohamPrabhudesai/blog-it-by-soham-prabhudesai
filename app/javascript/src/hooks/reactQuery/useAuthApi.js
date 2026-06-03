import authApi from "apis/auth";
import { setAuthHeaders, resetAuthTokens } from "apis/axios";
import { useMutation } from "react-query";
import routes from "src/routes";
import { setToLocalStorage } from "utils/storage";

export const useCreateUser = () =>
  useMutation({
    mutationFn: payload => authApi.signup(payload),
    onSuccess: () => {
      window.location.href = `${routes.authentication.login}`;
    },
  });

export const useLogin = () =>
  useMutation({
    mutationFn: payload => authApi.login(payload),
    onSuccess: response => {
      setToLocalStorage({
        authToken: response.data.authentication_token,
        email: response.data.email,
        userId: response.data.id,
        userName: response.data.name,
      });

      setAuthHeaders();

      window.location.href = `${routes.index}`;
    },
  });

export const useLogout = () =>
  useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      setToLocalStorage({
        authToken: null,
        email: null,
        userId: null,
        userName: null,
      });
      resetAuthTokens();

      window.location.href = `${routes.authentication.login}`;
    },
  });
