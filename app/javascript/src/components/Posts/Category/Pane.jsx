import React from "react";

import { Pane, Typography } from "@bigbinary/neetoui";
import { useFetchCategories } from "hooks/reactQuery/useCategoriesApi";
import { useTranslation } from "react-i18next";

import PaneItem from "./PaneItem";

const CategoryPane = ({ isOpen, onClose }) => {
  const { data: { categories = [] } = [] } = useFetchCategories();
  const { t } = useTranslation();

  return (
    <Pane
      closeOnEsc
      className="bg-neeto-ui-background"
      isOpen={isOpen}
      onClose={onClose}
    >
      <Pane.Header>
        <Typography className="text-neeto-ui-white" style="h2">
          {t("posts.categories_pane.header")}
        </Typography>
      </Pane.Header>
      <Pane.Body>
        <div className="flex h-full w-full flex-col justify-start gap-4 overflow-y-scroll p-4">
          {categories.map(category => (
            <PaneItem category={category} key={category.id} />
          ))}
        </div>
      </Pane.Body>
    </Pane>
  );
};

export default CategoryPane;
