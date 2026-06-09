import React from "react";

import { either, isNil, isEmpty } from "ramda";
import { Route, Switch, Redirect } from "react-router-dom";
import routes from "src/routes";
import { getFromLocalStorage } from "utils/storage";

import { Login, Signup } from "./components/Authentication";

const AuthenticationRoutes = () => {
  const authToken = getFromLocalStorage("authToken");
  const isLoggedIn = !either(isNil, isEmpty)(authToken);
  if (isLoggedIn) {
    return <Redirect to={routes.index} />;
  }

  return (
    <Switch>
      <Route exact component={Signup} path={routes.authentication.signup} />
      <Route exact component={Login} path={routes.authentication.login} />
    </Switch>
  );
};

export default AuthenticationRoutes;
