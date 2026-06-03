import QUERY_KEYS from "constants/query";

import postsApi from "apis/posts";
import { useMutation, useQuery } from "react-query";
import queryClient from "utils/queryClient";
import { getFromLocalStorage } from "utils/storage";

export const useFetchPosts = () => {
  const user_id = getFromLocalStorage("authUserId");

  return useQuery({
    queryKey: [QUERY_KEYS.POSTS],
    queryFn: async () => {
      const response = await postsApi.fetch(user_id);

      return response.data;
    },
    keepPreviousData: true,
  });
};
export const useShowPost = slug =>
  useQuery({
    queryKey: [QUERY_KEYS.POST_DETAILS, slug],
    queryFn: async () => {
      const response = await postsApi.show(slug);

      return response.data;
    },
    enabled: !!slug,
  });

export const useCreatePost = () =>
  useMutation({
    mutationFn: payload => postsApi.create(payload),

    onSuccess: () => {
      queryClient.invalidateQueries([QUERY_KEYS.POSTS]);
    },
  });
