import i18n from "i18next";
import * as yup from "yup";

export const MAX_USER_NAME_LENGTH = 255;
export const MAX_USER_EMAIL_LENGTH = 255;
export const MIN_PASSWORD_LENGTH = 6;

export const SIGNUP_FORM_VALIDATION_SCHEMA = yup.object().shape({
  name: yup
    .string()
    .required(i18n.t("authentication.form.errors.name_required"))
    .max(
      MAX_USER_NAME_LENGTH,
      i18n.t("authentication.form.errors.max_user_name_length_error")
    ),

  email: yup
    .string()
    .required(i18n.t("authentication.form.errors.email_required"))
    .max(
      MAX_USER_EMAIL_LENGTH,
      i18n.t("authentication.form.errors.max_user_email_length_error")
    ),

  password: yup
    .string()
    .required(i18n.t("authentication.form.errors.password_required"))
    .min(
      MIN_PASSWORD_LENGTH,
      i18n.t("authentication.form.errors.min_password_length_error")
    ),

  password_confirmation: yup
    .string()
    .required(
      i18n.t("authentication.form.errors.password_confirmation_required")
    )
    .oneOf(
      [yup.ref("password"), null],
      i18n.t("authentication.form.errors.password_must_match_error")
    ),
});

export const LOGIN_FORM_VALIDATION_SCHEMA = yup.object().shape({
  email: yup
    .string()
    .required(i18n.t("authentication.form.errors.email_required"))
    .max(
      MAX_USER_EMAIL_LENGTH,
      i18n.t("authentication.form.errors.max_user_email_length_error")
    ),

  password: yup
    .string()
    .required(i18n.t("authentication.form.errors.password_required"))
    .min(
      MIN_PASSWORD_LENGTH,
      i18n.t("authentication.form.errors.min_password_length_error")
    ),
});
