import React from "react";

import { Dropdown, Tag, Typography, Button } from "@bigbinary/neetoui";
import { isEmpty } from "ramda";
import { useTranslation } from "react-i18next";

const PostTableHeader = ({
  posts,
  selectedRows,
  selectedFilters,
  categories,
  handleBulkStatusChange,
  openBulkDeleteAlert,
}) => {
  const { Menu, MenuItem } = Dropdown;
  const { t } = useTranslation();

  if (!isEmpty(selectedRows)) {
    return (
      <div className="flex gap-2">
        <Typography className="text-neeto-ui-white" style="h3">
          {t("myposts.articlesSelected", {
            numSelected: selectedRows.length,
            numRows: posts.length,
          })}
        </Typography>
        <Dropdown
          buttonStyle="text"
          label={t("myposts.status.change")}
          strategy="fixed"
        >
          <Menu>
            <MenuItem.Button
              className="capitalize"
              onClick={() => handleBulkStatusChange("published")}
            >
              {t("myposts.status.publish")}
            </MenuItem.Button>
            <MenuItem.Button
              className="capitalize"
              onClick={() => handleBulkStatusChange("draft")}
            >
              {t("myposts.status.draft")}
            </MenuItem.Button>
          </Menu>
        </Dropdown>
        <Button
          label={t("myposts.delete")}
          style="danger"
          onClick={openBulkDeleteAlert}
        />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        <Typography className="text-neeto-ui-white" style="h3">
          {t("myposts.articlesWithCount", {
            count: posts.length,
          })}
        </Typography>
        {selectedFilters.title !== "" && (
          <Typography className="text-neeto-ui-white" style="h3">
            {t("myposts.forTitle", {
              title: selectedFilters.title,
            })}
          </Typography>
        )}
      </div>
      {!isEmpty(selectedFilters.categories) && (
        <div>
          {selectedFilters.categories.map(categoryId => {
            const category = categories.find(
              item => item.id === Number(categoryId)
            );

            if (!category) return null;

            return (
              <Tag key={categoryId} label={category.name} style="secondary" />
            );
          })}
        </div>
      )}
      {selectedFilters.status !== "" && (
        <Tag
          className="capitalize"
          label={selectedFilters.status}
          style={selectedFilters.status === "published" ? "success" : "danger"}
        />
      )}
    </div>
  );
};

export default PostTableHeader;
