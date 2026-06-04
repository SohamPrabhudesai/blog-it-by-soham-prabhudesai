import React from "react";

import { Typography } from "@bigbinary/neetoui";
import Container from "commons/Container";
import { useFetchCategories } from "hooks/reactQuery/useCategoriesApi";
import { useCreatePost } from "hooks/reactQuery/usePostsApi";
import { useTranslation } from "react-i18next";
import routes from "src/routes";
import { getFromLocalStorage } from "utils/storage";

import Form from "./Form";

const Create = ({ history }) => {
  const { t } = useTranslation();
  const { mutate: createPost } = useCreatePost();
  const { data: { categories = {} } = {} } = useFetchCategories();
  const currentUserId = getFromLocalStorage("authUserId");
  const handleSubmit = values => {
    createPost({
      title: values.title,
      description: values.description,
      category_ids: values.category.map(category => category.id),
      user_id: currentUserId,
      organisation_id: 1,
    });
    history.push(routes.index);
  };

  return (
    <Container>
      <div className="h-screen w-full flex-col justify-center gap-4 p-4">
        <Typography className="m-2 mb-4" style="h1">
          {t("posts.create_post.title")}
        </Typography>
        <Form categories={categories} handleSubmit={handleSubmit} />
      </div>
    </Container>
  );
};
export default Create;
