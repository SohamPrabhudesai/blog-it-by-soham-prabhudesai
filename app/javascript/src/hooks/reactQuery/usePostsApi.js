import QUERY_KEYS from "constants/query";

import postsApi from "apis/posts";
import { useMutation, useQuery } from "react-query";
import routes from "src/routes";
import useFiltersStore from "src/stores/useFiltersStore";
import queryClient from "utils/queryClient";
import { getFromLocalStorage } from "utils/storage";

export const useFetchPosts = () => {
  const userId = getFromLocalStorage("authUserId");

  const categories = useFiltersStore(state => state.categories);

  return useQuery({
    queryKey: [QUERY_KEYS.POSTS, categories],

    queryFn: async () => {
      const response = await postsApi.fetch({
        user_id: userId,
        categories: categories.map(category => category.id),
      });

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
    onError: () => {
      window.location.href = `${routes.authentication.unauthorizedPostAccess}`;
    },
  });
export const useGeneratePostReport = () =>
  useMutation({
    mutationFn: slug => postsApi.generatePdf(slug),
  });

export const useDownloadPostReport = () =>
  useMutation({
    mutationFn: slug => postsApi.download(slug),
  });

export const useDownloadBlogPdf = slug =>
  useQuery({
    queryKey: [],
    queryFn: async () => {
      const response = await postsApi.download(slug);

      return response.data;
    },
    enabled: false,
  });

export const useCreatePost = () =>
  useMutation({
    mutationFn: payload => postsApi.create(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.POSTS],
      });

      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.MY_POSTS],
      });
    },
  });

export const useDeletePost = () =>
  useMutation({
    mutationFn: slug => postsApi.destroy(slug),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.POSTS],
      });

      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.MY_POSTS],
      });
    },
  });

export const useUpdatePost = () =>
  useMutation({
    mutationFn: payload => postsApi.update(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.POSTS],
      });

      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.MY_POSTS],
      });

      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.POST_DETAILS],
      });
    },
  });

export const useUpdateVote = () =>
  useMutation({
    mutationFn: payload => postsApi.updateVote(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.POSTS],
      });
    },
  });
