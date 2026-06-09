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
              <PrivateRoute
                con
                exact
                component={PostsList}
                condition={isLoggedIn}
                path={routes.index}
              />
              <PrivateRoute
                exact
                component={CreatePost}
                condition={isLoggedIn}
                path={routes.posts.create}
              />
              <PrivateRoute
                exact
                component={ShowPost}
                condition={isLoggedIn}
                path={routes.posts.show}
              />
              <PrivateRoute
                exact
                component={MyPost}
                condition={isLoggedIn}
                path={routes.myposts}
              />
              <PrivateRoute
                exact
                component={EditPost}
                condition={isLoggedIn}
                path={routes.posts.edit}
              />
              <PrivateRoute
                exact
                component={UnauthorizedPostAccess}
                condition={isLoggedIn}
                path={routes.authentication.unauthorizedPostAccess}
              />
              <PrivateRoute
                exact
                component={Signup}
                condition={!isLoggedIn}
                path={routes.authentication.signup}
              />
              <PrivateRoute
                exact
                component={Login}
                condition={!isLoggedIn}
                path={routes.authentication.login}
              />
              <PrivateRoute
                component={PageNotFound}
                condition={isLoggedIn}
                path="*"
              />
            </Switch>
          </div>
        </QueryClientProvider>
      </Router>
    </Profiler>
  );
};

export default App;
