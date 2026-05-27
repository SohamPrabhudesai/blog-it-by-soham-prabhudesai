import React from "react";

import { Typography } from "@bigbinary/neetoui";

const Item = ({ title, description, date }) => (
  <div className="flex justify-between gap-8 border-b-2 border-neeto-ui-gray-400 px-4 py-8 text-neeto-ui-white">
    <div className="max-w-2xl space-y-3">
      <Typography className="font-bold" style="h3">
        {title}
      </Typography>
      <Typography className="line-clamp-3" style="body2">
        {description}
      </Typography>
      <Typography className="text-neeto-ui-gray-500" style="body3">
        {date}
      </Typography>
    </div>
  </div>
);

export default Item;
