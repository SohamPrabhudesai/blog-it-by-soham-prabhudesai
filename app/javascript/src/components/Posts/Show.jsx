import React from "react";

import { Typography } from "@bigbinary/neetoui";
import Container from "commons/Container";
import PageLoader from "commons/PageLoader";
import { useShowPost } from "hooks/reactQuery/usePostsApi";
import { useParams } from "react-router-dom";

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
      <div className="flex h-screen w-full flex-col justify-start gap-10 p-12 text-neeto-ui-white">
        <Typography style="h1">{post.title}</Typography>
        <Typography className="whitespace-pre-wrap" style="body1">
          {post.description}
        </Typography>
      </div>
    </Container>
  );
};

export default Show;
