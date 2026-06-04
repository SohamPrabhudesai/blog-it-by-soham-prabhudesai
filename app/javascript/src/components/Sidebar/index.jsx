import React from "react";

import { Book, Edit, Folder, List } from "@bigbinary/neeto-icons";
import { Button } from "@bigbinary/neetoui";
import routes from "src/routes";
import { getFromLocalStorage } from "utils/storage";

import NavButton from "./NavButton";
import Profile from "./PopoverProfile";

const Sidebar = () => {
  const userName = getFromLocalStorage("authUserName");

  return (
    <div className="flex h-screen flex-col gap-8 border-r-2 border-neeto-ui-border bg-neeto-ui-background p-4">
      <Button icon={Book} style="text" />
      <div className="flex h-full flex-col py-4">
        <div className="flex h-full flex-col gap-4">
          <NavButton icon={List} routes={[routes.index]} />
          <NavButton
            icon={Edit}
            routes={[routes.posts.create, routes.posts.edit]}
          />
          <NavButton icon={Folder} routes={[routes.myposts]} />
        </div>
        <Profile userName={userName} />
      </div>
    </div>
  );
};

export default Sidebar;
