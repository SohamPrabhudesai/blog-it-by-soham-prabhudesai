import React, { useState } from "react";

import { Table } from "@bigbinary/neetoui";
import DeleteAlert from "components/commons/DeleteAlert";
import { useFetchCategories } from "hooks/reactQuery/useCategoriesApi";
import {
  useBulkDeleteMyPosts,
  useBulkUpdateMyPosts,
} from "hooks/reactQuery/useMyPostsApi";
import { useTranslation } from "react-i18next";

import getPostTableColumns from "./columns";
import PostTableHeader from "./Header";

const PostTable = ({
  posts,
  handleDelete,
  handleStatusChange,
  tableColumnOptions,
  selectedFilters,
}) => {
  const [selectedRows, setSelectedRows] = useState([]);

  const [deleteAlert, setDeleteAlert] = useState({
    isOpen: false,
    type: null,
    slug: null,
    title: "",
    message: "",
  });

  const { t } = useTranslation();

  const { data: { categories = [] } = {} } = useFetchCategories();

  const { mutate: bulkUpdateMyPosts } = useBulkUpdateMyPosts();

  const { mutate: bulkDeleteMyPosts } = useBulkDeleteMyPosts();

  const rowData = posts.map(post => ({
    ...post,
    id: post.id,
    categories: post.categories?.map(category => category.name).join(", "),
  }));

  const openDeleteAlert = slug => {
    setDeleteAlert({
      isOpen: true,
      type: "single",
      slug,
      title: t("posts.editPost.deleteAlert.title"),
      message: t("posts.editPost.deleteAlert.message"),
    });
  };

  const openBulkDeleteAlert = () => {
    setDeleteAlert({
      isOpen: true,
      type: "bulk",
      slug: null,
      title: t("posts.editPost.deleteAlert.selectedTitle"),
      message: t("posts.editPost.deleteAlert.selectedMessage"),
    });
  };

  const handleBulkStatusChange = status => {
    bulkUpdateMyPosts({
      post_ids: selectedRows,
      status,
    });
  };

  const handleBulkDelete = () => {
    bulkDeleteMyPosts(selectedRows);
    setSelectedRows([]);
  };

  const handleDeleteAlertSubmit = () => {
    if (deleteAlert.type === "bulk") {
      handleBulkDelete();
    } else {
      handleDelete(deleteAlert.slug);
    }

    setDeleteAlert(prev => ({
      ...prev,
      isOpen: false,
    }));
  };

  const visibleColumns = getPostTableColumns({
    t,
    handleStatusChange,
    openDeleteAlert,
  }).filter(column =>
    tableColumnOptions.find(
      option => option.name === column.key && option.value
    )
  );

  return (
    <div className="flex flex-col gap-4">
      <PostTableHeader
        categories={categories}
        handleBulkStatusChange={handleBulkStatusChange}
        openBulkDeleteAlert={openBulkDeleteAlert}
        posts={posts}
        selectedFilters={selectedFilters}
        selectedRows={selectedRows}
      />
      <Table
        rowSelection
        columnData={visibleColumns}
        rowData={rowData}
        selectedRowKeys={selectedRows}
        onRowSelect={setSelectedRows}
      />
      <DeleteAlert
        isOpen={deleteAlert.isOpen}
        message={deleteAlert.message}
        slug={deleteAlert.slug}
        title={deleteAlert.title}
        type={deleteAlert.type}
        onSubmit={handleDeleteAlertSubmit}
        onClose={() =>
          setDeleteAlert(prev => ({
            ...prev,
            isOpen: false,
          }))
        }
      />
    </div>
  );
};

export default PostTable;
