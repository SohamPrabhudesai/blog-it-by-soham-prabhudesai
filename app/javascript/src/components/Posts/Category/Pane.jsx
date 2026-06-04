import React from "react";

import { Button, Pane, Typography } from "@bigbinary/neetoui";
import { useFetchCategories } from "hooks/reactQuery/useCategoriesApi";
import { useTranslation } from "react-i18next";
import useFiltersStore from "src/stores/useFiltersStore";

import PaneItem from "./PaneItem";

const FiltersPane = ({ isOpen, onClose }) => {
  const selectedCategories = useFiltersStore(state => state.categories);
  const { data: { categories = [] } = {} } = useFetchCategories();

  const { t } = useTranslation();

  const addCategoryFilter = useFiltersStore(state => state.addCategoryFilter);

  const removeCategoryFilter = useFiltersStore(
    state => state.removeCategoryFilter
  );

  const resetCategoryFilter = useFiltersStore(
    state => state.resetCategoryFilter
  );

  const handleCategoryClick = category => {
    const isSelected = selectedCategories.some(item => item.id === category.id);

    if (isSelected) {
      removeCategoryFilter(category);
    } else {
      addCategoryFilter(category);
    }
  };

  return (
    <Pane
      className="flex flex-col gap-2  border-l-2 border-l-neeto-ui-border bg-neeto-ui-background text-neeto-ui-white"
      isOpen={isOpen}
      onClose={onClose}
    >
      <Pane.Header>
        <div className="flex justify-between px-4">
          <Typography className="text-neeto-ui-white" style="h1">
            {t("posts.categories_pane.header")}
          </Typography>
          <Button
            className="hover: text-neeto-ui-primary-button hover:border-2 hover:border-neeto-ui-border hover:bg-neeto-ui-background"
            label={t("posts.categories_pane.clear")}
            style="text"
            onClick={resetCategoryFilter}
          />
        </div>
      </Pane.Header>
      <Pane.Body className="flex w-full flex-col items-stretch gap-2 text-center">
        {categories.map(category => (
          <PaneItem
            category={category}
            key={category.id}
            isSelected={selectedCategories.some(
              item => item.id === category.id
            )}
            onClick={() => handleCategoryClick(category)}
          />
        ))}
      </Pane.Body>
    </Pane>
  );
};

export default FiltersPane;
