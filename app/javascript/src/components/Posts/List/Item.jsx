import React from "react";

import { Typography } from "@bigbinary/neetoui";
import { Link } from "react-router-dom";
import routes from "src/routes";

import CategoryTag from "../Category/Tag";
import { formatDate } from "../utils";

const Item = ({ title, date, slug, author, categories }) => (
  <div className="flex justify-between gap-8 border-b-2 border-neeto-ui-border px-4 py-8 text-neeto-ui-white">
    <div className="max-w-2xl space-y-3">
      <Link to={routes.posts.showPath(slug)}>
        <Typography
          className="font-bold hover:text-neeto-ui-primary-button"
          style="h2"
        >
          {title}
        </Typography>
      </Link>
      <div className="flex gap-2">
        {categories?.map(category => (
          <CategoryTag key={category.id} name={category.name} />
        ))}
      </div>
      <Typography style="body2">{author.name}</Typography>
      <Typography className="text-neeto-ui-gray-500" style="body3">
        {formatDate(date)}
      </Typography>
    </div>
  </div>
);

export default Item;
