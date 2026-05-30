import React from "react";

import { NoData } from "@bigbinary/neetoui";
import { useTranslation } from "react-i18next";

import Container from "./Container";

const PageNotFound = () => {
  const { t } = useTranslation();

  return (
    <Container>
      {" "}
      <div className="flex h-screen items-center justify-center">
        <NoData
          title={t("pageNotFound.title")}
          primaryButtonProps={{
            label: t("pageNotFound.label"),
            to: "/",
          }}
        />
      </div>
    </Container>
  );
};

export default PageNotFound;
