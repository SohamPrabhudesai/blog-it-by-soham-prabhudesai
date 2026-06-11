import React, { useRef, useState } from "react";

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

import Header from "./Header";

import DeleteAlert from "../../../commons/DeleteAlert";
import {
  CREATE_POST_FORM_VALIDATION_SCHEMA,
  MAX_POST_DESCRIPTION_LENGTH,
  MAX_POST_TITLE_LENGTH,
} from "../../constants";

const Form = ({ t, post }) => {
  const history = useHistory();
  const [isPublish, setIsPublish] = useState(post.status === "published");
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);

  const submitRouteRef = useRef(routes.myposts);

  const { mutate: updatePost } = useUpdatePost();
  const { mutate: deletePost } = useDeletePost();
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
        {({ values, submitForm }) => (
          <div className="flex h-full w-full flex-col justify-between gap-7 p-4">
            <Header
              {...{
                isPublish,
                post,
                setIsDeleteAlertOpen,
                setIsPublish,
                submitForm,
                submitRouteRef,
              }}
            />
            <Input
              required
              className="w-full"
              label={t("posts.createForm.title")}
              maxLength={MAX_POST_TITLE_LENGTH}
              name="title"
              placeholder={t("posts.createForm.titlePlaceholder")}
              size="large"
              value={values.title}
              labelProps={{
                className: "text-xl font-bold",
              }}
            />
            <Select
              isClearable
              isMulti
              isSearchable
              required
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
            />
            <Textarea
              required
              className="w-full"
              label={t("posts.createForm.description")}
              maxLength={MAX_POST_DESCRIPTION_LENGTH}
              name="description"
              placeholder={t("posts.createForm.descriptionPlaceholder")}
              size="large"
              value={values.description}
              labelProps={{
                className: "text-xl font-bold",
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
