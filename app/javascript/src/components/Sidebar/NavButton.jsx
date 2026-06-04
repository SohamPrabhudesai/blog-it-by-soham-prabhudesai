import React from "react";

import { Button } from "@bigbinary/neetoui";
import classNames from "classnames";
import {
  useHistory,
  useLocation,
} from "react-router-dom/cjs/react-router-dom.min";

const NavButton = ({ icon, routes = [], onClick }) => {
  const history = useHistory();
  const location = useLocation();

  const isActive = routes.some(route => {
    if (route === location.pathname) return true;

    if (route.includes(":slug") && location.pathname.endsWith("/edit")) {
      return route.endsWith("/edit");
    }

    return false;
  });

  const handleClick = () => {
    if (onClick) {
      onClick();

      return;
    }

    if (routes.length > 0) {
      history.push(routes[0]);
    }
  };

  return (
    <Button
      icon={icon}
      style="text"
      className={classNames("rounded-md p-2", {
        "bg-neeto-ui-button-text-active": isActive,
      })}
      onClick={handleClick}
    />
  );
};

export default NavButton;
