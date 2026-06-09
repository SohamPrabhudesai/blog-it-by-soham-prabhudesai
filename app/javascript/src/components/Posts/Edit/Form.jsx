import React, { useRef, useState } from "react";

import { Eye, MenuHorizontal } from "@bigbinary/neeto-icons";
import {
  ActionDropdown,
  Button,
  Dropdown,
  Typography,
} from "@bigbinary/neetoui";
import {
  Form as NeetoUIForm,
  Input,
  Select,
  Textarea,
} from "@bigbinary/neetoui/formik";
import { useFetchCategories } from "hooks/reactQuery/useCategoriesApi";
import { useDeletePost, useUpdatePost } from "hooks/reactQuery/usePostsApi";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import routes from "src/routes";
import withT from "utils/withT";

import DeleteAlert from "../../commons/DeleteAlert";
import {
  CREATE_POST_FORM_VALIDATION_SCHEMA,
  MAX_POST_DESCRIPTION_LENGTH,
  MAX_POST_TITLE_LENGTH,
} from "../constants";
import { formatDate } from "../utils";

const Form = ({ t, post }) => {
  const history = useHistory();

  const [isPublish, setIsPublish] = useState(post.status === "published");

  const submitRouteRef = useRef(routes.myposts);

  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);

  const { mutate: updatePost } = useUpdatePost();

  const { mutate: deletePost } = useDeletePost();

  const { Menu, MenuItem } = ActionDropdown;

  const { data: { categories = [] } = {} } = useFetchCategories();

  const handleSubmit = values => {
    const route = submitRouteRef.current;

    updatePost({
      slug: post.slug,
      payload: {
        ...post,
        title: values.title,
        description: values.description,
        category_ids: values.category.map(category => category.id),
        status: isPublish ? "published" : "draft",
      },
      quiet: route !== routes.myposts,
    });

    history.push(route);
  };

  const handleDelete = () => {
    deletePost(post.slug);
    history.push(routes.myposts);
  };

  return (
    <div className="max-h-screen w-full">
      <NeetoUIForm
        formProps={{
          noValidate: true,
        }}
        formikProps={{
          enableReinitialize: true,
          initialValues: {
            title: post.title || "",
            description: post.description || "",
            category: post.categories || [],
          },
          validationSchema: CREATE_POST_FORM_VALIDATION_SCHEMA,
          validateOnChange: true,
          validateOnBlur: false,
          onSubmit: handleSubmit,
        }}
      >
        {({ values, errors, setFieldValue, submitForm, touched }) => (
          <div className="flex h-full w-full flex-col justify-between gap-7 p-4">
            <div className="flex w-full items-center justify-between px-4">
              <Typography className="m-2 mb-4" style="h1">
                {t("posts.editPost.title")}
              </Typography>
              <div className="flex h-fit items-center gap-2">
                {post.status === "draft" && post.updated_at && (
                  <Typography className="mr-2 text-white" style="body2">
                    {t("posts.draft.savedAt", {
                      time: formatDate(post.updated_at),
                    })}
                  </Typography>
                )}
                <Button
                  icon={Eye}
                  size="small"
                  style="text"
                  onClick={() => {
                    setIsPublish(false);

                    submitRouteRef.current = routes.posts.showPath(post.slug);

                    submitForm();
                  }}
                />
                <Button
                  label={t("posts.createPost.cancel")}
                  size="small"
                  style="secondary"
                  onClick={() => history.goBack()}
                />
                <ActionDropdown
                  label={
                    isPublish
                      ? t("posts.editForm.publish")
                      : t("posts.editForm.saveDraft")
                  }
                  onClick={submitForm}
                >
                  <Menu>
                    <MenuItem
                      className="w-full p-2 hover:cursor-pointer"
                      onClick={() => {
                        setIsPublish(false);

                        submitRouteRef.current = routes.myposts;
                      }}
                    >
                      <Typography>{t("posts.editForm.saveDraft")}</Typography>
                    </MenuItem>
                    <MenuItem
                      className="w-full p-2 hover:cursor-pointer"
                      onClick={() => {
                        setIsPublish(true);

                        submitRouteRef.current = routes.myposts;
                      }}
                    >
                      <Typography>{t("posts.editForm.publish")}</Typography>
                    </MenuItem>
                  </Menu>
                </ActionDropdown>
                <Dropdown buttonStyle="text" icon={MenuHorizontal}>
                  <Dropdown.Menu>
                    <Dropdown.MenuItem.Button
                      style="danger"
                      onClick={() => setIsDeleteAlertOpen(true)}
                    >
                      {t("posts.editPost.delete")}
                    </Dropdown.MenuItem.Button>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            </div>
            <Input
              required
              className="w-full"
              error={touched.title && errors.title}
              label={t("posts.createForm.title")}
              maxLength={MAX_POST_TITLE_LENGTH}
              name="title"
              placeholder={t("posts.createForm.titlePlaceholder")}
              size="large"
              value={values.title}
              labelProps={{
                className: "text-xl font-bold",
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
              values={values.category}
              labelProps={{
                className: "text-xl font-bold",
              }}
              optionRemapping={{
                label: "name",
                value: "id",
              }}
              onChange={selectedOptions => {
                setFieldValue("category", selectedOptions || []);
              }}
            />
            <Textarea
              required
              className="w-full"
              error={touched.description && errors.description}
              label={t("posts.createForm.description")}
              maxLength={MAX_POST_DESCRIPTION_LENGTH}
              name="description"
              placeholder={t("posts.createForm.descriptionPlaceholder")}
              size="large"
              value={values.description}
              labelProps={{
                className: "text-xl font-bold",
              }}
              onChange={event => {
                setFieldValue("description", event.target.value);
              }}
            />
          </div>
        )}
      </NeetoUIForm>
      <DeleteAlert
        isOpen={isDeleteAlertOpen}
        message={t("posts.editPost.deleteAlert.message")}
        title={t("posts.editPost.deleteAlert.title")}
        onClose={() => setIsDeleteAlertOpen(false)}
        onSubmit={handleDelete}
      />
    </div>
  );
};

export default withT(Form);
