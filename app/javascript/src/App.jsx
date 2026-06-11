import React, { Profiler } from "react";

import PageNotFound from "components/commons/PageNotFound";
import MyPost from "components/MyPost";
import { CreatePost, ShowPost, EditPost } from "components/Posts";
import PostsList from "components/Posts/List";
import { either, isNil, isEmpty } from "ramda";
import { QueryClientProvider } from "react-query";
import { BrowserRouter as Router, Switch } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import routes from "src/routes";
import queryClient from "utils/queryClient";
import { getFromLocalStorage } from "utils/storage";

import { Login, Signup } from "./components/Authentication";
import UnauthorizedPostAccess from "./components/Authentication/Errors/UnauthorizedPostAccess";
import PrivateRoute from "./components/commons/PrivateRoute";

const AUTHENTICATED_ROUTES = [
  { path: routes.index, component: PostsList },
  { path: routes.posts.create, component: CreatePost },
  { path: routes.posts.show, component: ShowPost },
  { path: routes.posts.edit, component: EditPost },
  { path: routes.myposts, component: MyPost },
  {
    path: routes.authentication.unauthorizedPostAccess,
    component: UnauthorizedPostAccess,
  },
];

const AUTHENTICATION_ROUTES = [
  { path: routes.authentication.signup, component: Signup },
  { path: routes.authentication.login, component: Login },
];

const App = () => {
  const authToken = getFromLocalStorage("authToken");
  const isLoggedIn = !either(isNil, isEmpty)(authToken);

  return (
    <Profiler>
      <Router>
        <QueryClientProvider client={queryClient}>
          <ToastContainer />
          <div className="neeto-ui-theme--dark h-screen w-screen overflow-hidden bg-neeto-ui-background">
            <Switch>
              {AUTHENTICATED_ROUTES.map(({ path, component }) => (
                <PrivateRoute
                  exact
                  component={component}
                  condition={isLoggedIn}
                  key={path}
                  path={path}
                  redirectRoute={routes.authentication.login}
                />
              ))}
              {AUTHENTICATION_ROUTES.map(({ path, component }) => (
                <PrivateRoute
                  exact
                  component={component}
                  condition={!isLoggedIn}
                  key={path}
                  path={path}
                  redirectRoute={routes.index}
                />
              ))}
              <PrivateRoute
                component={PageNotFound}
                condition={isLoggedIn}
                path="*"
                redirectRoute={routes.authentication.login}
              />
            </Switch>
          </div>
        </QueryClientProvider>
      </Router>
    </Profiler>
  );
};

export default App;
