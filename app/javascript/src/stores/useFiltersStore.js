import { reject, append, equals } from "ramda";
import { create } from "zustand";

const useFiltersStore = create(set => ({
  categories: [],
  addCategoryFilter: category =>
    set(prevState => ({
      categories: prevState.categories.some(item => equals(item, category))
        ? prevState.categories
        : append(category, prevState.categories),
    })),
  removeCategoryFilter: category =>
    set(prevState => ({
      categories: reject(item => equals(item, category), prevState.categories),
    })),
  resetCategoryFilter: () => set(_ => ({ categories: [] })),
}));

export default useFiltersStore;
