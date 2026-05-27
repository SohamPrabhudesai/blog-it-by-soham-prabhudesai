import React from "react";

import { Typography } from "@bigbinary/neetoui";

import PostItem from "./Item";

const PostsList = () => (
  <div className="h-screen w-full flex-col justify-center gap-2 p-4">
    <Typography className="font-bold" style="h1">
      Blog Posts
    </Typography>
    <PostItem date="29 September 2024" description="Hi there" title="Hello" />
  </div>
);

export default PostsList;
