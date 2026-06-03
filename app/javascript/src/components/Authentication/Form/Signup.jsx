import React from "react";

import { Button, Typography } from "@bigbinary/neetoui";
import { Form as NeetoUIForm, Input } from "@bigbinary/neetoui/formik";
import { Link } from "react-router-dom/cjs/react-router-dom.min";
import routes from "src/routes";
import withT from "utils/withT";

import {
  SIGNUP_FORM_VALIDATION_SCHEMA,
  MAX_USER_NAME_LENGTH,
  MAX_USER_EMAIL_LENGTH,
} from "./constants";

const Signup = ({ t, handleSubmit }) => (
  <div className="flex h-screen w-screen items-center justify-center">
    <NeetoUIForm
      formProps={{
        noValidate: true,
      }}
      formikProps={{
        initialValues: {
          name: "",
          email: "",
          password: "",
          password_confirmation: "",
        },
        validationSchema: SIGNUP_FORM_VALIDATION_SCHEMA,
        validateOnChange: true,
        validateOnBlur: false,
        onSubmit: handleSubmit,
      }}
    >
      {({ values, errors, setFieldValue, submitForm, touched }) => (
        <div className="flex h-full w-[50vw] min-w-[350px] max-w-[700px] flex-col gap-4 rounded-md border-2 border-neeto-ui-border px-8 py-8 shadow-md shadow-neeto-ui-button-text-active">
          <div className="mb-8 flex flex-col items-center justify-center gap-2">
            <Typography className="font-bold text-neeto-ui-white" style="h2">
              {t("authentication.form.signup.title")}
            </Typography>
            <div className="flex gap-1">
              <Typography
                className="font-bold text-neeto-ui-white"
                component="span"
                style="body2"
              >
                {t("authentication.form.signup.option")}
              </Typography>
              <Link to={routes.authentication.login}>
                <Typography
                  className="font-bold text-neeto-ui-primary-button hover:text-neeto-ui-primary-800"
                  component="span"
                  style="body2"
                >
                  {t("authentication.form.signup.link")}
                </Typography>
              </Link>
            </div>
          </div>
          <div className="flex h-full w-full flex-col items-start gap-4">
            <Input
              required
              className="w-full"
              error={touched.name && errors.name}
              label={t("authentication.form.name")}
              labelProps={{ className: "text-lg font-bold" }}
              maxLength={MAX_USER_NAME_LENGTH}
              name="name"
              placeholder={t("authentication.form.namePlaceholder")}
              value={values.name}
              onChange={event => {
                setFieldValue("name", event.target.value);
              }}
            />
            <Input
              required
              className="w-full"
              error={touched.email && errors.email}
              label={t("authentication.form.email")}
              labelProps={{ className: "text-lg font-bold" }}
              maxLength={MAX_USER_EMAIL_LENGTH}
              name="email"
              placeholder={t("authentication.form.emailPlaceholder")}
              value={values.email}
              onChange={event => {
                setFieldValue("email", event.target.value);
              }}
            />
            <Input
              required
              className="w-full"
              error={touched.password && errors.password}
              label={t("authentication.form.password")}
              labelProps={{ className: "text-lg font-bold" }}
              name="password"
              placeholder={t("authentication.form.passwordPlaceholder")}
              type="password"
              value={values.password}
              onChange={event => {
                setFieldValue("password", event.target.value);
              }}
            />
            <Input
              required
              className="w-full"
              label={t("authentication.form.password_confirmation")}
              labelProps={{ className: "text-lg font-bold" }}
              name="password_confirmation"
              placeholder={t("authentication.form.confirmPasswordPlaceholder")}
              type="password"
              value={values.password_confirmation}
              error={
                touched.password_confirmation && errors.password_confirmation
              }
              onChange={event => {
                setFieldValue("password_confirmation", event.target.value);
              }}
            />
            <div className="mt-6 flex w-full justify-end gap-2 self-end">
              <Button
                className="px-5 py-2"
                label={t("authentication.form.cancel")}
                style="tertiary"
                type="reset"
              />
              <Button
                className="px-5 py-2"
                label={t("authentication.form.signup.submit")}
                onClick={submitForm}
              />
            </div>
          </div>
        </div>
      )}
    </NeetoUIForm>
  </div>
);

export default withT(Signup);
