import React from "react";

import { Left } from "@bigbinary/neeto-icons";
import { Avatar, Typography, Button } from "@bigbinary/neetoui";
import Container from "commons/Container";
import PageLoader from "commons/PageLoader";
import { useShowPost } from "hooks/reactQuery/usePostsApi";
import { useParams } from "react-router-dom";
import routes from "src/routes";

import CategoryTag from "./Category/Tag";
import { formatDate } from "./utils";

const Show = () => {
  const { slug } = useParams();
  const { data: { post = {} } = {}, isLoading } = useShowPost(slug);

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
        <Button
          className="w-fit"
          icon={Left}
          style="text"
          to={routes.posts.index}
        />
        <div className="flex gap-2">
          {post.categories?.map(category => (
            <CategoryTag key={category.id} name={category.name} />
          ))}
        </div>
        <Typography style="h1">{post.title}</Typography>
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
