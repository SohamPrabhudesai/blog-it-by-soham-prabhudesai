import React from "react";

import { Typography } from "@bigbinary/neetoui";
import classNames from "classnames";

const PaneItem = ({ category, isSelected, onClick }) => (
  <div
    role="button"
    tabIndex={0}
    className={classNames(
      "cursor-pointer rounded-md border p-4 transition-colors duration-200",
      {
        "border-neeto-ui-primary-500 bg-neeto-ui-primary-500 text-white":
          isSelected,
        "bg-neeto-ui-gray-900 border-neeto-ui-border hover:bg-neeto-ui-gray-800":
          !isSelected,
      }
    )}
    onClick={onClick}
  >
    <Typography style="body1">{category.name}</Typography>
  </div>
);

export default PaneItem;
