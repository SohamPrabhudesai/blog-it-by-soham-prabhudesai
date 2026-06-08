import React from "react";

import { Tag } from "@bigbinary/neetoui";

const CategoryTag = ({ name }) => (
  <Tag label={name} size="small" style="secondary" type="outline" />
);

export default CategoryTag;
