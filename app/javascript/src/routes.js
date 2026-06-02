const routes = {
  index: "/",
  posts: {
    index: "/posts",
    create: "/posts/create",
    show: "/posts/:slug",
    showPath: slug => `/posts/${slug}`,
  },
};

export default routes;
