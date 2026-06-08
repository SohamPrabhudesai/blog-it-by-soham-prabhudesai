import React from "react";

import { Pane, Typography } from "@bigbinary/neetoui";
import { useFetchCategories } from "hooks/reactQuery/useCategoriesApi";
import useMyPostsFilterStore from "src/stores/useMyPostsFilterStore";
import withT from "utils/withT";

import Form from "./Form";

const FilterPane = ({ isOpen, onClose, t, handleSubmit }) => {
  const { data: { categories = [] } = {} } = useFetchCategories();

  const {
    title,
    categories: storedCategoryIds,
    status,
  } = useMyPostsFilterStore();

  const selectedCategories = categories.filter(category =>
    storedCategoryIds.includes(category.id)
  );

  return (
    <Pane
      className="flex flex-col gap-2 border-l-2 border-l-neeto-ui-border bg-neeto-ui-background text-neeto-ui-white"
      isOpen={isOpen}
      onClose={onClose}
    >
      <Pane.Header>
        <Typography className="text-neeto-ui-white" style="h1">
          {t("myposts.pane.header")}
        </Typography>
      </Pane.Header>
      <Pane.Body className="flex w-full flex-col items-stretch gap-2 text-center">
        <Form
          categories={categories}
          category={selectedCategories}
          handleSubmit={handleSubmit}
          status={status}
          title={title}
          onClose={onClose}
        />
      </Pane.Body>
    </Pane>
  );
};

export default withT(FilterPane);
