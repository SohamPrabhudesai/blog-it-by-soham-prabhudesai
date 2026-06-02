import i18n from "i18next";
import * as yup from "yup";

export const MAX_POST_TITLE_LENGTH = 125;
export const MAX_POST_DESCRIPTION_LENGTH = 10000;
export const CREATE_POST_FORM_VALIDATION_SCHEMA = yup.object().shape({
  title: yup
    .string()
    .required()
    .max(MAX_POST_TITLE_LENGTH, i18n.t("posts.errors.max_title_length_error")),

  description: yup
    .string()
    .required()
    .max(
      MAX_POST_DESCRIPTION_LENGTH,
      i18n.t("posts.errors.max_description_length_error")
    ),
  category: yup
    .array()
    .required()
    .min(1, i18n.t("posts.errors.min_categories_error")),
});
