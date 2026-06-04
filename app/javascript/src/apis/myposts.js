import axios from "axios";

const fetch = user_id => axios.get("/my_posts", { params: { user_id } });

const myPostsApi = { fetch };
export default myPostsApi;
