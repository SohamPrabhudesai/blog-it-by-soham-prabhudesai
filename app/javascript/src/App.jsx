import React from "react";

import { CreatePost, ShowPost } from "components/Posts";
import { QueryClientProvider } from "react-query";
import { Route, Switch, BrowserRouter as Router } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import queryClient from "utils/queryClient";

import PageNotFound from "./components/commons/PageNotFound";
import PostsList from "./components/Posts/List";
import routes from "./routes";

const App = () => (
  <Router>
    <QueryClientProvider client={queryClient}>
      <ToastContainer />
      <div className="neeto-ui-theme--dark h-screen w-screen overflow-hidden bg-neeto-ui-background">
        <Switch>
          <Route exact component={CreatePost} path={routes.posts.create} />
          <Route exact component={ShowPost} path={routes.posts.show} />
          <Route exact component={PostsList} path={routes.posts.index} />
          <Route exact component={PostsList} path="/" />
          <Route component={PageNotFound} path="*" />
        </Switch>
      </div>
    </QueryClientProvider>
  </Router>
);

export default App;
