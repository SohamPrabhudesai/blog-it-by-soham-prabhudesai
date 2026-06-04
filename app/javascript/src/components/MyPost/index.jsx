import React from "react";

import { Typography } from "@bigbinary/neetoui";
import { useFetchMyPosts } from "hooks/reactQuery/useMyPostsApi";
import { useDeletePost, useUpdatePost } from "hooks/reactQuery/usePostsApi";
import { useTranslation } from "react-i18next";

import PostTable from "./PostTable";

import Container from "../commons/Container";

const MyPost = () => {
  const { t } = useTranslation();
  const { mutate: deletePost } = useDeletePost();
  const { mutate: updatePost } = useUpdatePost();

  const { data: { posts = [] } = {} } = useFetchMyPosts();
  const handleDelete = slug => {
    deletePost(slug);
  };

  const handleStatusChange = post => {
    const updatedPost = {
      ...post,
      status: post.status === "published" ? "draft" : "published",
    };
    updatePost({ slug: post.slug, payload: updatedPost });
  };

  return (
    <Container>
      <div className=" flex flex-col gap-8 p-8">
        <Typography style="h1">{t("myposts.title")}</Typography>
        <PostTable
          handleDelete={handleDelete}
          handleStatusChange={handleStatusChange}
          posts={posts}
        />
      </div>
    </Container>
  );
};

export default MyPost;
