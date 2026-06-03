import React from "react";

import { Signup, Login } from "components/Authentication";
import PageNotFound from "components/commons/PageNotFound";
import PrivateRoute from "components/commons/PrivateRoute";
import { either, isNil, isEmpty } from "ramda";
import { QueryClientProvider } from "react-query";
import { Route, Switch, BrowserRouter as Router } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import routes from "src/routes";
import queryClient from "utils/queryClient";
import { getFromLocalStorage } from "utils/storage";

import AuthenticatedRoutes from "./AuthenticatedRoutes";

const App = () => {
  const authToken = getFromLocalStorage("authToken");
  const isLoggedIn = !either(isNil, isEmpty)(authToken);

  return (
    <Router>
      <QueryClientProvider client={queryClient}>
        <ToastContainer />
        <div className="neeto-ui-theme--dark h-screen w-screen overflow-hidden bg-neeto-ui-background">
          <Switch>
            <Route
              exact
              component={Signup}
              path={routes.authentication.signup}
            />
            <Route exact component={Login} path={routes.authentication.login} />
            <PrivateRoute
              component={AuthenticatedRoutes}
              condition={isLoggedIn}
              path="/"
              redirectRoute={routes.authentication.login}
            />
            <Route component={PageNotFound} path="*" />
          </Switch>
        </div>
      </QueryClientProvider>
    </Router>
  );
};

export default App;
