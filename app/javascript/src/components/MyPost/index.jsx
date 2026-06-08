import React, { useState } from "react";

import { Filter } from "@bigbinary/neeto-icons";
import {
  ActionDropdown,
  Button,
  Checkbox,
  Typography,
} from "@bigbinary/neetoui";
import { useFetchMyPosts } from "hooks/reactQuery/useMyPostsApi";
import { useDeletePost, useUpdatePost } from "hooks/reactQuery/usePostsApi";
import { useTranslation } from "react-i18next";
import useMyPostsFilterStore from "src/stores/useMyPostsFilterStore";

import { DEFAULT_TABLE_COLUMN_OPTIONS } from "./constants";
import FilterPane from "./Pane";
import PostTable from "./PostTable";

import Container from "../commons/Container";

const MyPost = () => {
  const [tableColumnOptions, setTableColumnOptions] = useState(
    DEFAULT_TABLE_COLUMN_OPTIONS
  );
  const [isFilterPaneOpen, setIsFilterPaneOpen] = useState(false);
  const { title, categories, status } = useMyPostsFilterStore();

  const { t } = useTranslation();
  const { mutate: deletePost } = useDeletePost();
  const { mutate: updatePost } = useUpdatePost();

  const { data: { posts = [] } = {} } = useFetchMyPosts({
    title,
    categories,
    status,
  });

  const handleDelete = slug => {
    deletePost(slug);
  };

  const {
    setTitleFilter,
    setStatusFilter,
    addCategoryFilter,
    resetCategoryFilter,
  } = useMyPostsFilterStore();

  const handleStatusChange = post => {
    const updatedPost = {
      ...post,
      status: post.status === "published" ? "draft" : "published",
    };
    updatePost({ slug: post.slug, payload: updatedPost });
  };

  const handleFilterSubmit = values => {
    setTitleFilter(values.title);

    resetCategoryFilter();

    values.category.forEach(category => {
      addCategoryFilter(category.id);
    });

    setStatusFilter(values.status);

    setIsFilterPaneOpen(false);
  };

  return (
    <Container>
      <div className=" flex flex-col gap-8 p-8">
        <div className="flex justify-between">
          <Typography style="h1">{t("myposts.title")}</Typography>
          <div className="flex gap-2">
            <ActionDropdown label={t("myposts.columns")}>
              <ActionDropdown.Menu>
                {tableColumnOptions.map(({ name, value }) => (
                  <ActionDropdown.MenuItem
                    className="p-2 text-center"
                    key={name}
                  >
                    <Checkbox
                      checked={value}
                      className="capitalize"
                      disabled={name === "title"}
                      label={t("myposts.checkbox", { name })}
                      onChange={() => {
                        setTableColumnOptions(state =>
                          state.map(column =>
                            column.name === name
                              ? {
                                  ...column,
                                  value: !column.value,
                                }
                              : column
                          )
                        );
                      }}
                    />
                  </ActionDropdown.MenuItem>
                ))}
              </ActionDropdown.Menu>
            </ActionDropdown>
            <Button
              icon={Filter}
              style="secondary"
              onClick={() => setIsFilterPaneOpen(true)}
            />
          </div>
        </div>
        <PostTable
          handleDelete={handleDelete}
          handleStatusChange={handleStatusChange}
          posts={posts}
          selectedFilters={{ title, categories, status }}
          tableColumnOptions={tableColumnOptions}
        />
      </div>
      <FilterPane
        handleSubmit={handleFilterSubmit}
        isOpen={isFilterPaneOpen}
        onClose={() => setIsFilterPaneOpen(false)}
      />
    </Container>
  );
};

export default MyPost;
