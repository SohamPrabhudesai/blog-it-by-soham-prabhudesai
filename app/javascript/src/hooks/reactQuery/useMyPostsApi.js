import QUERY_KEYS from "constants/query";

import myPostsApi from "apis/myposts";
import { useQuery } from "react-query";
import { getFromLocalStorage } from "utils/storage";

export const useFetchMyPosts = () => {
  const user_id = getFromLocalStorage("authUserId");

  return useQuery({
    queryKey: [QUERY_KEYS.MY_POSTS],
    queryFn: async () => {
      const response = await myPostsApi.fetch(user_id);

      return response.data;
    },
    keepPreviousData: true,
  });
};
