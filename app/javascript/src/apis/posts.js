import axios from "axios";

const fetch = user_id => axios.get("/posts", { params: { user_id } });
const create = payload => axios.post("/posts", { post: payload });
const show = slug => axios.get(`/posts/${slug}`);
const postsApi = { fetch, create, show };
export default postsApi;
