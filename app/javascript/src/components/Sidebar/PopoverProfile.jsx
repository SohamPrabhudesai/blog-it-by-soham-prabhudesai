import React, { useRef } from "react";

import { Avatar, Button, Popover, Typography } from "@bigbinary/neetoui";
import { useLogout } from "hooks/reactQuery/useAuthApi";
import { useTranslation } from "react-i18next";
import { getFromLocalStorage } from "utils/storage";

const Profile = () => {
  const avatarRef = useRef(null);
  const { t } = useTranslation();
  const userName = getFromLocalStorage("authUserName");
  const email = getFromLocalStorage("authEmail");
  const { mutate: logout } = useLogout();

  return (
    <div className="flex flex-col items-center self-end">
      <div ref={avatarRef}>
        <Avatar user={{ name: userName }} />
      </div>
      <Popover reference={avatarRef}>
        <div className="flex items-center gap-2 border-b-2 border-neeto-ui-border p-2">
          <Avatar size="large" user={{ name: userName }} />
          <div className="flex flex-col">
            <Typography style="body1">{userName}</Typography>
            <Typography className="text-neeto-ui-gray-500" style="body2">
              {email}
            </Typography>
          </div>
        </div>
        <div className="flex w-full justify-end">
          <Button
            className="neeto-ui-mt-3"
            label={t("user.logout")}
            size="small"
            style="danger"
            onClick={logout}
          />
        </div>
      </Popover>
    </div>
  );
};

export default Profile;
