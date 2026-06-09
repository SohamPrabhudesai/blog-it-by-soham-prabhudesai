import React, { useRef, useState } from "react";

import { MenuHorizontal } from "@bigbinary/neeto-icons";
import { Dropdown, Table, Tag, Typography, Button } from "@bigbinary/neetoui";
import { useFetchCategories } from "hooks/reactQuery/useCategoriesApi";
import {
  useBulkUpdateMyPosts,
  useBulkDeleteMyPosts,
} from "hooks/reactQuery/useMyPostsApi";
import { isEmpty } from "ramda";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom/cjs/react-router-dom.min";
import routes from "src/routes";

import DeleteAlert from "../commons/DeleteAlert";
import { formatDate } from "../Posts/utils";

const PostTable = ({
  posts,
  handleDelete,
  handleStatusChange,
  tableColumnOptions,
  selectedFilters,
}) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const typeRef = useRef(null);
  const slugRef = useRef(null);
  const titleRef = useRef(null);
  const messageRef = useRef(null);
  const { t } = useTranslation();
  const { data: { categories = [] } = {} } = useFetchCategories();
  const { mutate: bulkUpdateMyPosts } = useBulkUpdateMyPosts();
  const { mutate: bulkDeleteMyPosts } = useBulkDeleteMyPosts();

  const rowData = posts.map(post => ({
    ...post,
    id: post.id,
    categories: post?.categories?.map(category => category.name).join(", "),
  }));

  const handleDeleteAlertSubmit = (type, slug = null) => {
    if (type === "bulk") {
      handleBulkDelete();
    } else {
      handleDelete(slug);
    }
    setIsDeleteAlertOpen(false);
  };

  const handleBulkStatusChange = status => {
    const post_ids = selectedRows;
    bulkUpdateMyPosts({
      post_ids,
      status,
    });
  };

  const handleBulkDelete = () => {
    const post_ids = selectedRows;
    setSelectedRows([]);

    bulkDeleteMyPosts(post_ids);
  };

  const columnData = [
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
                onClick={() => {
                  typeRef.current = "single";
                  slugRef.current = record.slug;

                  titleRef.current = t("posts.editPost.deleteAlert.title");
                  messageRef.current = t("posts.editPost.deleteAlert.message");

                  setIsDeleteAlertOpen(true);
                }}
              >
                {t("posts.editPost.delete")}
              </Dropdown.MenuItem.Button>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      ),
    },
  ];

  const visibleColumns = columnData.filter(column =>
    tableColumnOptions.find(
      option => option.name === column.key && option.value
    )
  );

  return (
    <div className="flex flex-col gap-4">
      <div>
        {isEmpty(selectedRows) ? (
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <Typography className="text-neeto-ui-white" style="h3">
                {t("myposts.articlesWithCount", {
                  count: posts.length,
                })}
              </Typography>
              {selectedFilters.title !== "" && (
                <Typography className="text-neeto-ui-white" style="h3">
                  {t("myposts.forTitle", { title: selectedFilters.title })}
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
                    <Tag
                      key={categoryId}
                      label={category.name}
                      style="secondary"
                    />
                  );
                })}
              </div>
            )}
            {selectedFilters.status !== "" && (
              <div>
                <Tag
                  className="capitalize"
                  key={selectedFilters.status}
                  label={selectedFilters.status}
                  style={
                    selectedFilters.status === "published"
                      ? "success"
                      : "danger"
                  }
                />
              </div>
            )}
          </div>
        ) : (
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
              <Dropdown.Menu>
                <Dropdown.MenuItem.Button
                  className="capitalize"
                  onClick={() => {
                    handleBulkStatusChange("published");
                  }}
                >
                  {t("myposts.status.publish")}
                </Dropdown.MenuItem.Button>
                <Dropdown.MenuItem.Button
                  className="capitalize"
                  onClick={() => {
                    handleBulkStatusChange("draft");
                  }}
                >
                  {t("myposts.status.draft")}
                </Dropdown.MenuItem.Button>
              </Dropdown.Menu>
            </Dropdown>
            <Button
              label={t("myposts.delete")}
              style="danger"
              onClick={() => {
                typeRef.current = "bulk";

                titleRef.current = t(
                  "posts.editPost.deleteAlert.selectedTitle"
                );

                messageRef.current = t(
                  "posts.editPost.deleteAlert.selectedMessage"
                );

                setIsDeleteAlertOpen(true);
              }}
            />
          </div>
        )}
      </div>
      <Table
        rowSelection
        columnData={visibleColumns}
        rowData={rowData}
        selectedRowKeys={selectedRows}
        onRowSelect={selectedKeys => {
          setSelectedRows(selectedKeys);
        }}
      />
      <DeleteAlert
        isOpen={isDeleteAlertOpen}
        message={messageRef.current}
        slug={slugRef.current}
        title={titleRef.current}
        type={typeRef.current}
        onClose={() => setIsDeleteAlertOpen(false)}
        onSubmit={handleDeleteAlertSubmit}
      />
    </div>
  );
};

export default PostTable;
