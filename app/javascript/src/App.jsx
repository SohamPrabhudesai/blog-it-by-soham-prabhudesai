import React from "react";

import { Signup, Login } from "components/Authentication";
import { QueryClientProvider } from "react-query";
import { Route, Switch, BrowserRouter as Router } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import routes from "src/routes";
import queryClient from "utils/queryClient";

import AuthenticatedRoutes from "./AuthenticatedRoutes";

const App = () => (
  <Router>
    <QueryClientProvider client={queryClient}>
      <ToastContainer />
      <div className="neeto-ui-theme--dark h-screen w-screen overflow-hidden bg-neeto-ui-background">
        <Switch>
          <Route exact component={Signup} path={routes.authentication.signup} />
          <Route exact component={Login} path={routes.authentication.login} />
          <AuthenticatedRoutes />
        </Switch>
      </div>
    </QueryClientProvider>
  </Router>
);

export default App;
