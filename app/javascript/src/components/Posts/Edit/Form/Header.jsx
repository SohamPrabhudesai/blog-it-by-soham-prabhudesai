import React from "react";

import { Eye, MenuHorizontal } from "@bigbinary/neeto-icons";
import {
  ActionDropdown,
  Button,
  Dropdown,
  Typography,
} from "@bigbinary/neetoui";
import routes from "src/routes";
import withT from "utils/withT";

import { formatDate } from "../../utils";

const { Menu, MenuItem } = ActionDropdown;
const { Menu: DropdownMenu, MenuItem: DropdownMenuItem } = Dropdown;

const Header = ({
  submitRouteRef,
  setIsPublish,
  submitForm,
  isPublish,
  t,
  post,
  setIsDeleteAlertOpen,
}) => (
  <div className="flex w-full items-center justify-between px-4">
    <Typography className="m-2 mb-4" style="h1">
      {t("posts.editPost.title")}
    </Typography>
    <div className="flex h-fit items-center gap-2">
      {post.status === "draft" && post.updated_at && (
        <Typography className="mr-2 text-white" style="body2">
          {t("posts.draft.savedAt", {
            time: formatDate(post.updated_at),
          })}
        </Typography>
      )}
      <Button
        icon={Eye}
        size="small"
        style="text"
        onClick={() => {
          setIsPublish(false);

          submitRouteRef.current = routes.posts.showPath(post.slug);

          submitForm();
        }}
      />
      <Button
        label={t("posts.createPost.cancel")}
        size="small"
        style="secondary"
        onClick={() => history.goBack()}
      />
      <ActionDropdown
        label={
          isPublish
            ? t("posts.editForm.publish")
            : t("posts.editForm.saveDraft")
        }
        onClick={submitForm}
      >
        <Menu>
          <MenuItem
            className="w-full p-2 hover:cursor-pointer"
            onClick={() => {
              setIsPublish(false);

              submitRouteRef.current = routes.myposts;
            }}
          >
            <Typography>{t("posts.editForm.saveDraft")}</Typography>
          </MenuItem>
          <MenuItem
            className="w-full p-2 hover:cursor-pointer"
            onClick={() => {
              setIsPublish(true);

              submitRouteRef.current = routes.myposts;
            }}
          >
            <Typography>{t("posts.editForm.publish")}</Typography>
          </MenuItem>
        </Menu>
      </ActionDropdown>
      <Dropdown buttonStyle="text" icon={MenuHorizontal}>
        <DropdownMenu>
          <DropdownMenuItem.Button
            style="danger"
            onClick={() => setIsDeleteAlertOpen(true)}
          >
            {t("posts.editPost.delete")}
          </DropdownMenuItem.Button>
        </DropdownMenu>
      </Dropdown>
    </div>
  </div>
);

export default withT(Header);
