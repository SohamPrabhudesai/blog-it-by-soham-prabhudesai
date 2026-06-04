import React from "react";

import PageNotFound from "components/commons/PageNotFound";
import { CreatePost, ShowPost } from "components/Posts";
import PostsList from "components/Posts/List";
import { either, isNil, isEmpty } from "ramda";
import { Route, Switch, Redirect } from "react-router-dom";
import routes from "src/routes";
import { getFromLocalStorage } from "utils/storage";

const PrivateRoute = () => {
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
      <Route component={PageNotFound} path="*" />
    </Switch>
  );
};

export default PrivateRoute;
