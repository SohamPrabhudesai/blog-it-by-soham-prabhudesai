import React from "react";

import classnames from "classnames";
import Sidebar from "components/Sidebar";
import PropTypes from "prop-types";

const Container = ({ children, className = "" }) => (
  <div className="flex h-screen w-screen">
    <Sidebar />
    <div className={classnames("flex-1 overflow-auto", [className])}>
      {children}
    </div>
  </div>
);

Container.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Container;
