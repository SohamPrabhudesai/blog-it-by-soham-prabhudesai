const routes = {
  index: "/",
  authentication: {
    signup: "/signup",
    login: "/login",
  },
  posts: {
    index: "/posts",
    create: "/posts/create",
    show: "/posts/:slug",
    showPath: slug => `/posts/${slug}`,
  },
};

export default routes;
