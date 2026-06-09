import React from "react";

import { MenuHorizontal } from "@bigbinary/neeto-icons";
import { Dropdown, Typography } from "@bigbinary/neetoui";
import { formatDate } from "components/Posts/utils";
import { Link } from "react-router-dom";
import routes from "src/routes";

const getPostTableColumns = ({ t, handleStatusChange, openDeleteAlert }) => [
  {
    dataIndex: "title",
    key: "title",
    title: "Title",
    width: 150,
    render: (_, post) => (
      <Link to={routes.posts.showPath(post.slug)}>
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
    key: "last published",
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
        <Dropdown buttonStyle="text" icon={MenuHorizontal} strategy="fixed">
          <Dropdown.Menu>
            <Dropdown.MenuItem.Button
              className="capitalize"
              onClick={() => handleStatusChange(record)}
            >
              {record.status === "published"
                ? t("posts.editPost.unpublish")
                : t("posts.editPost.publish")}
            </Dropdown.MenuItem.Button>
            <Dropdown.MenuItem.Button
              style="danger"
              onClick={() => openDeleteAlert(record.slug)}
            >
              {t("posts.editPost.delete")}
            </Dropdown.MenuItem.Button>
          </Dropdown.Menu>
        </Dropdown>
      </div>
    ),
  },
];

export default getPostTableColumns;
