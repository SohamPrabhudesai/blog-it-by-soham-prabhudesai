import React from "react";

import { Edit, Left } from "@bigbinary/neeto-icons";
import { Avatar, Typography, Button, Tag } from "@bigbinary/neetoui";
import classNames from "classnames";
import Container from "commons/Container";
import PageLoader from "commons/PageLoader";
import { useShowPost } from "hooks/reactQuery/usePostsApi";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import routes from "src/routes";
import { getFromLocalStorage } from "utils/storage";

import CategoryTag from "./Category/Tag";
import { formatDate } from "./utils";

const Show = () => {
  const { slug } = useParams();
  const { data: { post = {} } = {}, isLoading } = useShowPost(slug);
  const currentUserId = getFromLocalStorage("authUserId");
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <div className="flex h-screen w-full flex-col justify-center">
        <PageLoader />
      </div>
    );
  }

  return (
    <Container>
      <div className="flex h-screen w-full flex-col justify-start gap-10 overflow-y-scroll p-12 text-neeto-ui-white">
        <Button className="w-fit" icon={Left} style="text" to={routes.index} />
        <div className="flex gap-2">
          {post.categories?.map(category => (
            <CategoryTag key={category.id} name={category.name} />
          ))}
        </div>
        <div className="flex w-full justify-between">
          <Typography style="h1">{post.title}</Typography>
          <div className="flex w-fit items-center gap-4 px-2">
            {post.status === "draft" && (
              <Tag label={t("posts.status.draft")} style="danger" />
            )}
            <Button
              icon={Edit}
              style="text"
              to={routes.posts.editPost(post.slug)}
              tooltipProps={{ content: "Edit post", position: "top" }}
              className={classNames({
                invisible: currentUserId !== post.author.id,
              })}
            />
          </div>
        </div>
        <div className="flex gap-4 p-2">
          <Avatar size="large" user={{ name: post.author.name }} />
          <div className="flex flex-col gap-1">
            <Typography className="font-bold" style="body1">
              {post.author.name}
            </Typography>
            <Typography style="body2">{formatDate(post.created_at)}</Typography>
          </div>
        </div>
        <Typography className="whitespace-pre-wrap" style="body1">
          {post.description}
        </Typography>
      </div>
    </Container>
  );
};

export default Show;
