import React from "react";

import { Typography } from "@bigbinary/neetoui";
import dayjs from "dayjs";
import { Link } from "react-router-dom";
import routes from "src/routes";

const Item = ({ title, description, date, slug }) => (
  <div className="flex justify-between gap-8 border-b-2 border-neeto-ui-border px-4 py-8 text-neeto-ui-white">
    <div className="max-w-2xl space-y-3">
      <Link to={routes.posts.showPath(slug)}>
        <Typography className="font-bold" style="h3">
          {title}
        </Typography>
      </Link>
      <Typography className="line-clamp-3" style="body2">
        {description}
      </Typography>
      <Typography className="text-neeto-ui-gray-500" style="body3">
        {dayjs(date).format("MMM D, YYYY")}
      </Typography>
    </div>
  </div>
);

export default Item;
