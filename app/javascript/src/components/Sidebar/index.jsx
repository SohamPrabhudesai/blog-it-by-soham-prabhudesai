import React, { useState } from "react";

import { Book, Edit, FilterAz, List } from "@bigbinary/neeto-icons";
import { Button } from "@bigbinary/neetoui";
import CategoryPane from "components/Posts/Category/Pane";
import routes from "src/routes";
import { getFromLocalStorage } from "utils/storage";

import NavButton from "./NavButton";
import Profile from "./PopoverProfile";

const Sidebar = () => {
  const [isFilterPaneOpen, setIsFilterPaneOpen] = useState(false);

  const userName = getFromLocalStorage("authUserName");

  return (
    <>
      <div className="flex h-screen flex-col gap-8 border-r-2 border-neeto-ui-border bg-neeto-ui-background p-4">
        <Button icon={Book} style="text" />
        <div className="flex h-full flex-col py-4">
          <div className="flex h-full flex-col gap-4">
            <NavButton icon={List} route={routes.index} />
            <NavButton icon={Edit} route={routes.posts.create} />
            <NavButton
              disableCondition={path => path !== routes.index}
              icon={FilterAz}
              isActive={isFilterPaneOpen}
              onClick={() => setIsFilterPaneOpen(true)}
            />
          </div>
          <Profile userName={userName} />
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
