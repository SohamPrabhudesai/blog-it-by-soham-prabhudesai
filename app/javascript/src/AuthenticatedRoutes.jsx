import React from "react";

import PageNotFound from "components/commons/PageNotFound";
import MyPost from "components/MyPost";
import { CreatePost, ShowPost, EditPost } from "components/Posts";
import PostsList from "components/Posts/List";
import { either, isNil, isEmpty } from "ramda";
import { Route, Switch, Redirect } from "react-router-dom";
import routes from "src/routes";
import { getFromLocalStorage } from "utils/storage";

import UnauthorizedPostAccess from "./components/Authentication/Errors/UnauthorizedPostAccess";

const AuthenticatedRoutes = () => {
  const authToken = getFromLocalStorage("authToken");
  const isLoggedIn = !either(isNil, isEmpty)(authToken);
  if (!isLoggedIn) {
    return <Redirect to={routes.authentication.login} />;
  }

  return (
    <Switch>
      <Route exact component={PostsList} path={routes.index} />
      <Route exact component={CreatePost} path={routes.posts.create} />
      <Route exact component={ShowPost} path={routes.posts.show} />
      <Route exact component={MyPost} path={routes.myposts} />
      <Route exact component={EditPost} path={routes.posts.edit} />
      <Route
        exact
        component={UnauthorizedPostAccess}
        path={routes.authentication.unauthorizedPostAccess}
      />
      <Route component={PageNotFound} path="*" />
    </Switch>
  );
};

export default AuthenticatedRoutes;
