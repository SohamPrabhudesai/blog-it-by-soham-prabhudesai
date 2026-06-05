import React from "react";

import { MenuHorizontal } from "@bigbinary/neeto-icons";
import { Dropdown, Table, Typography } from "@bigbinary/neetoui";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom/cjs/react-router-dom.min";
import routes from "src/routes";

import { formatDate } from "../Posts/utils";

const PostTable = ({ posts, handleDelete, handleStatusChange }) => {
  const rowData = posts.map(post => ({
    ...post,
    categories: post?.categories?.map(category => category.name).join(", "),
  }));

  const { t } = useTranslation();

  return (
    <Table
      rowData={rowData}
      columnData={[
        {
          dataIndex: "title",
          key: "title",
          title: "Title",
          width: 150,
          render: (_, post) => (
            <Link to={routes.posts.editPost(post.slug)}>
              <Typography className="underline">{post.title}</Typography>
            </Link>
          ),
        },
        {
          dataIndex: "categories",
          key: "categories",
          title: "Category",
          width: 120,
          render: (_, post) => <Typography>{post.categories}</Typography>,
        },
        {
          dataIndex: "published_at",
          key: "published_at",
          title: "Last Published At",
          width: 150,
          render: (_, post) => (
            <Typography>{formatDate(post.published_at)}</Typography>
          ),
        },
        {
          dataIndex: "status",
          key: "status",
          title: "Status",
          width: 50,
          render: (status, record) => (
            <div className="flex items-center justify-between">
              <Typography className="capitalize">{status}</Typography>
              <Dropdown
                buttonStyle="text"
                icon={MenuHorizontal}
                strategy="fixed"
              >
                <Dropdown.Menu>
                  <Dropdown.MenuItem.Button
                    className="capitalize"
                    onClick={() => handleStatusChange(record)}
                  >
                    {record.status === "published"
                      ? t("posts.edit_post.unpublish")
                      : t("posts.edit_post.publish")}
                  </Dropdown.MenuItem.Button>
                  <Dropdown.MenuItem.Button
                    style="danger"
                    onClick={() => handleDelete(record.slug)}
                  >
                    {t("posts.edit_post.delete")}
                  </Dropdown.MenuItem.Button>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          ),
        },
      ]}
    />
  );
};

export default PostTable;
