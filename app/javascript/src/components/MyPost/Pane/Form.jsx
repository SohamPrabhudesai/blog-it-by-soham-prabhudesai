import React from "react";

import { Button } from "@bigbinary/neetoui";
import { Form as NeetoUIForm, Input, Select } from "@bigbinary/neetoui/formik";
import withT from "utils/withT";

const STATUS_OPTIONS = [
  { label: "Both", value: "" },
  { label: "Published", value: "published" },
  { label: "Draft", value: "draft" },
];

const Form = ({
  t,
  handleSubmit,
  categories,
  onClose,
  title,
  category,
  status,
}) => (
  <div className="max-h-screen w-full">
    <NeetoUIForm
      formProps={{
        noValidate: true,
      }}
      formikProps={{
        enableReinitialize: true,
        initialValues: {
          title: title || "",
          category: category || [],
          status: status || "",
        },
        onSubmit: handleSubmit,
      }}
    >
      {({ values, errors, setFieldValue, submitForm, touched }) => (
        <div className="neeto-ui-theme--dark flex h-full w-full flex-col justify-between gap-7 p-4">
          <Input
            required
            className="w-full"
            error={touched.title && errors.title}
            label={t("posts.createForm.title")}
            name="title"
            placeholder={t("posts.createForm.titlePlaceholder")}
            size="large"
            value={values.title}
            labelProps={{
              className: "text-xl font-bold text-white",
            }}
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
            label={t("posts.createForm.category")}
            name="category"
            options={categories}
            placeholder={t("posts.createForm.categoryPlaceholder")}
            size="large"
            value={values.category}
            labelProps={{
              className: "text-xl font-bold text-white",
            }}
            optionRemapping={{
              label: "name",
              value: "id",
            }}
            onChange={selectedOptions => {
              setFieldValue("category", selectedOptions || []);
            }}
          />
          <Select
            isSearchable
            required
            error={touched.status}
            label={t("myposts.pane.status")}
            name="status"
            options={STATUS_OPTIONS}
            placeholder={t("myposts.categoryPlaceholder")}
            size="large"
            labelProps={{
              className: "text-xl font-bold text-white",
            }}
            optionRemapping={{
              label: "label",
              value: "value",
            }}
            value={
              STATUS_OPTIONS.find(option => option.value === values.status) ||
              STATUS_OPTIONS[0]
            }
            onChange={selectedOption => {
              setFieldValue("status", selectedOption?.value ?? "");
            }}
          />
          <div className="flex w-full justify-end gap-2 self-end">
            <Button
              label={t("posts.createPost.cancel")}
              style="tertiary"
              type="reset"
              onClick={onClose}
            />
            <Button label={t("myposts.pane.submit")} onClick={submitForm} />
          </div>
        </div>
      )}
    </NeetoUIForm>
  </div>
);

export default withT(Form);
