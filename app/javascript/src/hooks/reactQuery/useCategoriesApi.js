import QUERY_KEYS from "constants/query";

import categoriesApi from "apis/categories";
import { useQuery } from "react-query";

export const useFetchCategories = () =>
  useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES],
    queryFn: async () => {
      const response = await categoriesApi.fetch();

      return response.data;
    },
    keepPreviousData: true,
  });
