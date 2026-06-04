import React from "react";

import Container from "commons/Container";
import PageLoader from "components/commons/PageLoader";
import { useShowPost } from "hooks/reactQuery/usePostsApi";
import { Redirect, useParams } from "react-router-dom/cjs/react-router-dom.min";
import routes from "src/routes";
import { getFromLocalStorage } from "utils/storage";

import Form from "./Form";

const Edit = () => {
  const { slug } = useParams();
  const currentUserId = getFromLocalStorage("authUserId");

  const { data: { post = {} } = {}, isLoading } = useShowPost(slug);

  if (isLoading) {
    return (
      <Container>
        <div className="h-screen w-full flex-col justify-center gap-4 p-4">
          <PageLoader />
        </div>
      </Container>
    );
  }

  if (post.author.id !== currentUserId) {
    return <Redirect to={routes.posts.showPath(slug)} />;
  }

  return (
    <Container>
      <div className="h-screen w-full flex-col justify-center gap-4 p-4">
        <Form post={post} />
      </div>
    </Container>
  );
};
export default Edit;
