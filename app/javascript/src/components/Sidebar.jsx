import React from "react";

import { Book, List } from "@bigbinary/neeto-icons";
import { Button } from "@bigbinary/neetoui";
import classNames from "classnames";
import {
  useHistory,
  useLocation,
} from "react-router-dom/cjs/react-router-dom.min";

import routes from "../routes";

const Sidebar = () => {
  const history = useHistory();
  const location = useLocation();
  const isActive = path => location.pathname === path;

  return (
    <div className="flex h-screen flex-col gap-8 border-r-2 border-neeto-ui-gray-400 bg-neeto-ui-background p-4">
      <Button icon={Book} style="text" />
      <div className="flex flex-col gap-4">
        <Button
          icon={List}
          style="text"
          className={classNames("rounded-md p-2", {
            "bg-neeto-ui-gray-100": isActive(routes.posts.index),
          })}
          onClick={() => history.push(routes.posts.index)}
        />
      </div>
    </div>
  );
};

export default Sidebar;
