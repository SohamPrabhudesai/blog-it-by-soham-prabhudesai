import QUERY_KEYS from "constants/query";

import myPostsApi from "apis/myposts";
import { useMutation, useQuery } from "react-query";
import queryClient from "utils/queryClient";
import { getFromLocalStorage } from "utils/storage";

export const useFetchMyPosts = filters => {
  const user_id = getFromLocalStorage("authUserId");

  const { title = "", categories = [], status = "" } = filters || {};

  return useQuery({
    queryKey: [QUERY_KEYS.MY_POSTS, title, categories, status],
    queryFn: async () => {
      const response = await myPostsApi.fetch(user_id, {
        title,
        categories,
        status,
      });

      return response.data;
    },
    keepPreviousData: true,
  });
};

export const useBulkUpdateMyPosts = () =>
  useMutation({
    mutationFn: ({ post_ids, status }) =>
      myPostsApi.bulk_update(post_ids, status),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.MY_POSTS],
      });

      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.POSTS],
      });
    },
  });

export const useBulkDeleteMyPosts = () =>
  useMutation({
    mutationFn: post_ids => myPostsApi.bulk_delete(post_ids),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.MY_POSTS],
      });

      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.POSTS],
      });
    },
  });
