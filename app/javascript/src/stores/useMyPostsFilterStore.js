import { reject, append, equals } from "ramda";
import { create } from "zustand";

const useFiltersStore = create(set => ({
  title: "",
  categories: [],
  status: "",

  setTitleFilter: title =>
    set(() => ({
      title,
    })),

  setStatusFilter: status =>
    set(() => ({
      status,
    })),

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

  resetCategoryFilter: () =>
    set(() => ({
      categories: [],
    })),
}));

export default useFiltersStore;
