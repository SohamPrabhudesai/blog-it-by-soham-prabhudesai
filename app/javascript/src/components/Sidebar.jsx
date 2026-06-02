import React, { useState } from "react";

import { Book, Edit, FilterAz, List } from "@bigbinary/neeto-icons";
import { Button } from "@bigbinary/neetoui";
import classNames from "classnames";
import {
  useHistory,
  useLocation,
} from "react-router-dom/cjs/react-router-dom.min";

import CategoryPane from "./Posts/Category/Pane";

import routes from "../routes";

const Sidebar = () => {
  const [isFilterPaneOpen, setIsFilterPaneOpen] = useState(false);
  const history = useHistory();
  const location = useLocation();
  const isActive = path => location.pathname === path;

  return (
    <>
      <div className="flex h-screen flex-col gap-8 border-r-2 border-neeto-ui-border bg-neeto-ui-background p-4">
        <Button icon={Book} style="text" />
        <div className="flex flex-col gap-4">
          <Button
            icon={List}
            style="text"
            className={classNames("rounded-md p-2", {
              "bg-neeto-ui-button-text-active ":
                isActive(routes.posts.index) || isActive(routes.index),
            })}
            onClick={() => history.push(routes.posts.index)}
          />
          <Button
            icon={Edit}
            style="text"
            className={classNames("rounded-md p-2", {
              "bg-neeto-ui-button-text-active": isActive(routes.posts.create),
            })}
            onClick={() => history.push(routes.posts.create)}
          />
          <Button
            disabled={!(isActive(routes.index) || isActive(routes.posts.index))}
            icon={FilterAz}
            style="text"
            className={classNames("rounded-md p-2", {
              "bg-neeto-ui-button-text-active": isFilterPaneOpen,
            })}
            onClick={() => setIsFilterPaneOpen(true)}
          />
        </div>
      </div>
      <CategoryPane
        isOpen={isFilterPaneOpen}
        onClose={() => setIsFilterPaneOpen(false)}
      />
    </>
  );
};

export default Sidebar;
