import React from "react";

import { NoData } from "@bigbinary/neetoui";
import { useTranslation } from "react-i18next";

const PageNotFound = () => {
  const { t } = useTranslation();

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <NoData
        title={t("pageNotFound.title")}
        primaryButtonProps={{
          label: t("pageNotFound.label"),
          to: "/",
        }}
      />
    </div>
  );
};

export default PageNotFound;
