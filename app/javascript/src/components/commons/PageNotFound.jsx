import React from "react";

import { NoData } from "@bigbinary/neetoui";
import withT from "utils/withT";

const PageNotFound = ({ t, title = "pageNotFound.title" }) => (
  <div className="flex h-screen w-screen items-center justify-center">
    <NoData
      title={t(title)}
      primaryButtonProps={{
        label: t("pageNotFound.label"),
        to: "/",
      }}
    />
  </div>
);

export default withT(PageNotFound);
