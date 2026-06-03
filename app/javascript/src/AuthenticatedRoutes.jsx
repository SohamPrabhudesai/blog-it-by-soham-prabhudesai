import React from "react";

import { CreatePost, ShowPost } from "components/Posts";
import PostsList from "components/Posts/List";
import { Route, Switch } from "react-router-dom";
import routes from "src/routes";

const AuthenticatedRoutes = () => (
  <Switch>
    <Route exact component={PostsList} path={routes.index} />
    <Route exact component={CreatePost} path={routes.posts.create} />
    <Route exact component={ShowPost} path={routes.posts.show} />
  </Switch>
);

export default AuthenticatedRoutes;
