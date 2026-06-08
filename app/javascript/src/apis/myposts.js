import axios from "axios";

const fetch = (user_id, filters = {}) =>
  axios.get("/my_posts", {
    params: {
      user_id,
      ...filters,
    },
  });

const bulk_update = (post_ids, status) =>
  axios.patch("/my_posts/bulk_update", {
    post_ids,
    status,
  });

const bulk_delete = post_ids =>
  axios.delete("/my_posts/bulk_delete", {
    data: { post_ids },
  });
const myPostsApi = { fetch, bulk_update, bulk_delete };

export default myPostsApi;
