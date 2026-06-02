import React from "react";

import { Button } from "@bigbinary/neetoui";
import {
  Form as NeetoUIForm,
  Select,
  Input,
  Textarea,
} from "@bigbinary/neetoui/formik";
import withT from "utils/withT";

import {
  CREATE_POST_FORM_VALIDATION_SCHEMA,
  MAX_POST_DESCRIPTION_LENGTH,
  MAX_POST_TITLE_LENGTH,
} from "./constants";

const Form = ({ t, handleSubmit, categories }) => (
  <div className="max-h-screen w-full">
    <NeetoUIForm
      formProps={{
        noValidate: true,
      }}
      formikProps={{
        initialValues: {
          title: "",
          description: "",
          category: [],
        },
        validationSchema: CREATE_POST_FORM_VALIDATION_SCHEMA,
        validateOnChange: true,
        validateOnBlur: false,
        onSubmit: handleSubmit,
      }}
    >
      {({ values, errors, setFieldValue, submitForm, touched }) => (
        <div className="flex h-full w-full flex-col justify-between gap-7 p-4">
          <Input
            required
            className="w-full"
            error={touched.title && errors.title}
            label={t("posts.create_form.title")}
            labelProps={{ className: "text-xl font-bold" }}
            maxLength={MAX_POST_TITLE_LENGTH}
            name="title"
            placeholder={t("posts.create_form.titlePlaceholder")}
            size="large"
            value={values.title}
            onChange={event => {
              setFieldValue("title", event.target.value);
            }}
          />
          <Select
            isClearable
            isMulti
            isSearchable
            required
            error={touched.category && errors.category}
            label={t("posts.create_form.category")}
            labelProps={{ className: "text-xl font-bold" }}
            name="category"
            optionRemapping={{ label: "name", value: "id" }}
            options={categories}
            placeholder={t("posts.create_form.categoryPlaceholder")}
            size="large"
            values={values.category}
            onChange={selectedOptions => {
              setFieldValue("category", selectedOptions || []);
            }}
          />
          <Textarea
            required
            className="w-full"
            error={touched.description && errors.description}
            label={t("posts.create_form.description")}
            labelProps={{ className: "text-xl font-bold" }}
            maxLength={MAX_POST_DESCRIPTION_LENGTH}
            name="description"
            placeholder={t("posts.create_form.descriptionPlaceholder")}
            size="large"
            value={values.description}
            onChange={event => {
              setFieldValue("description", event.target.value);
            }}
          />
          <div className="flex w-full justify-end gap-2 self-end">
            <Button
              label={t("posts.create_post.cancel")}
              style="tertiary"
              type="reset"
            />
            <Button
              label={t("posts.create_post.submit")}
              onClick={submitForm}
            />
          </div>
        </div>
      )}
    </NeetoUIForm>
  </div>
);

export default withT(Form);
