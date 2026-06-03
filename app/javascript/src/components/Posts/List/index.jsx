import React from "react";

import { Button, Typography } from "@bigbinary/neetoui";
import Container from "commons/Container";
import PageLoader from "components/commons/PageLoader";
import { useFetchPosts } from "hooks/reactQuery/usePostsApi";
import { isNil, isEmpty, either } from "ramda";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import routes from "src/routes";

import PostItem from "./Item";

const PostsList = () => {
  const { t } = useTranslation();

  const { data: { posts = [] } = {}, isLoading } = useFetchPosts();

  if (isLoading) {
    return (
      <div className="flex h-screen w-full flex-col justify-center">
        <PageLoader />
      </div>
    );
  }

  if (either(isNil, isEmpty)(posts)) {
    return (
      <Container>
        <div className="flex h-screen w-full flex-col items-center justify-start gap-2 p-4">
          <div className="mb-72 flex h-fit w-full justify-between self-start px-2">
            <Typography style="h1">Blog Posts</Typography>
            <Button
              className="h-fit"
              label={t("posts.add_post")}
              to={routes.posts.create}
            />
          </div>
          <Typography className="text-neeto-ui-white" style="h2">
            {t("posts.no_posts")}
          </Typography>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="h-screen w-full flex-col justify-center gap-2 p-4">
        <div className="flex w-full justify-between px-2">
          <Typography className="font-bold" style="h1">
            Blog Posts
          </Typography>
          <Link to={routes.posts.create}>
            <Button label={t("posts.add_post")} />
          </Link>
        </div>
        <div className="flex flex-col gap-4">
          {posts.map(post => (
            <PostItem
              author={post.author}
              categories={post.categories}
              date={post.created_at}
              key={post.id}
              slug={post.slug}
              title={post.title}
            />
          ))}
        </div>
      </div>
    </Container>
  );
};

export default PostsList;
