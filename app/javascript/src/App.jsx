import React, { Profiler } from "react";

import { QueryClientProvider } from "react-query";
import { BrowserRouter as Router } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import queryClient from "utils/queryClient";

import AuthenticatedRoutes from "./AuthenticatedRoutes";
import AuthenticationRoutes from "./AuthenticationRoutes";

const App = () => (
  <Profiler>
    <Router>
      <QueryClientProvider client={queryClient}>
        <ToastContainer />
        <div className="neeto-ui-theme--dark h-screen w-screen overflow-hidden bg-neeto-ui-background">
          <AuthenticationRoutes />
          <AuthenticatedRoutes />
        </div>
      </QueryClientProvider>
    </Router>
  </Profiler>
);

export default App;
