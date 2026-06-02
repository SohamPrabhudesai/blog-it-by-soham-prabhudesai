import React from "react";

import { Typography } from "@bigbinary/neetoui";

const PaneItem = ({ category }) => (
  <div className="w-full min-w-fit bg-neeto-ui-border p-2 text-center">
    <Typography className="text-neeto-ui-white">{category.name}</Typography>
  </div>
);

export default PaneItem;
