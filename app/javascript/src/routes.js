const routes = {
  index: "/",
  authentication: {
    signup: "/signup",
    login: "/login",
    unauthorized_post_access: "/unauthorized-post-access",
  },
  posts: {
    index: "/posts",
    create: "/posts/create",
    show: "/posts/:slug",
    showPath: slug => `/posts/${slug}`,
    edit: "/posts/:slug/edit",
    editPost: slug => `/posts/${slug}/edit`,
  },
  myposts: "/myposts",
};

export default routes;
