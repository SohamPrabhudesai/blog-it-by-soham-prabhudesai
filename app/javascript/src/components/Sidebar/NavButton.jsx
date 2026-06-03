import React from "react";

import { Button } from "@bigbinary/neetoui";
import classNames from "classnames";
import {
  useHistory,
  useLocation,
} from "react-router-dom/cjs/react-router-dom.min";

const NavButton = ({
  icon,
  route,
  onClick,
  disabled = false,
  isActive: customIsActive,
  disableCondition,
}) => {
  const history = useHistory();
  const location = useLocation();

  const isRouteActive = route ? location.pathname === route : false;

  const active = customIsActive !== undefined ? customIsActive : isRouteActive;

  const handleClick = () => {
    if (onClick) onClick();
    else if (route) history.push(route);
  };

  return (
    <Button
      icon={icon}
      style="text"
      className={classNames("rounded-md p-2", {
        "bg-neeto-ui-button-text-active": active,
      })}
      disabled={
        disableCondition ? disableCondition(location.pathname) : disabled
      }
      onClick={handleClick}
    />
  );
};

export default NavButton;
