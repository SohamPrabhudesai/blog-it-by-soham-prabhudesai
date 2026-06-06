import i18n from "i18next";
import * as yup from "yup";

export const MAX_USER_NAME_LENGTH = 255;
export const MAX_USER_EMAIL_LENGTH = 255;
export const MIN_PASSWORD_LENGTH = 6;

export const SIGNUP_FORM_VALIDATION_SCHEMA = yup.object().shape({
  name: yup
    .string()
    .required(i18n.t("authentication.form.errors.nameRequired"))
    .max(
      MAX_USER_NAME_LENGTH,
      i18n.t("authentication.form.errors.maxUserNameLengthError")
    ),

  email: yup
    .string()
    .required(i18n.t("authentication.form.errors.emailRequired"))
    .max(
      MAX_USER_EMAIL_LENGTH,
      i18n.t("authentication.form.errors.maxUserEmailLengthError")
    ),

  password: yup
    .string()
    .required(i18n.t("authentication.form.errors.passwordRequired"))
    .min(
      MIN_PASSWORD_LENGTH,
      i18n.t("authentication.form.errors.minPasswordLengthError")
    ),

  password_confirmation: yup
    .string()
    .required(i18n.t("authentication.form.errors.passwordConfirmationRequired"))
    .oneOf(
      [yup.ref("password"), null],
      i18n.t("authentication.form.errors.passwordMustMatchError")
    ),
});

export const LOGIN_FORM_VALIDATION_SCHEMA = yup.object().shape({
  email: yup
    .string()
    .required(i18n.t("authentication.form.errors.emailRequired"))
    .max(
      MAX_USER_EMAIL_LENGTH,
      i18n.t("authentication.form.errors.maxUserEmailLengthError")
    ),

  password: yup
    .string()
    .required(i18n.t("authentication.form.errors.passwordRequired"))
    .min(
      MIN_PASSWORD_LENGTH,
      i18n.t("authentication.form.errors.minPasswordLengthError")
    ),
});
