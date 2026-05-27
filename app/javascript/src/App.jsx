import React from "react";

import Sidebar from "components/Sidebar";
import { Route, Switch, BrowserRouter as Router } from "react-router-dom";

import PageNotFound from "./components/commons/PageNotFound";
import PostsList from "./components/PostsList";
import routes from "./routes";

const App = () => (
  <Router>
    {" "}
    <div className="neeto-ui-theme--dark flex h-screen w-screen overflow-hidden bg-neeto-ui-background">
      <Sidebar />
      <div className="flex flex-1 items-center justify-center">
        <Switch>
          <Route component={PostsList} path={routes.posts.index} />
          <Route exact component={PostsList} path="/" />
          <Route component={PageNotFound} path="*" />
        </Switch>
      </div>
    </div>
  </Router>
);

export default App;
