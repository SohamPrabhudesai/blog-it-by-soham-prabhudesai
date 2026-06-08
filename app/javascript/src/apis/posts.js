import axios from "axios";

const fetch = params => axios.get("/posts", { params });

const create = payload => axios.post("/posts", { post: payload });

const update = ({ slug, payload, quiet = false }) => {
  const path = quiet ? `/posts/${slug}?quiet` : `/posts/${slug}`;

  return axios.put(path, {
    post: payload,
  });
};

const updateVote = ({ slug, vote_type }) =>
  axios.patch(`/posts/${slug}/vote`, { vote_type });

const show = slug => axios.get(`/posts/${slug}`);

const destroy = slug => axios.delete(`/posts/${slug}`);

const postsApi = { fetch, create, show, update, destroy, updateVote };
export default postsApi;
