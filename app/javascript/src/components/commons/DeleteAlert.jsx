import React from "react";

import { Alert } from "@bigbinary/neetoui";
import withT from "utils/withT";

const DeleteAlert = ({
  t,
  isOpen,
  onClose,
  onSubmit,
  type,
  slug,
  message,
  title,
}) => (
  <Alert
    cancelButtonLabel={t("posts.editPost.cancel")}
    className="neeto-ui-theme--dark text-neeto-ui-white"
    closeOnOutsideClick={false}
    isOpen={isOpen}
    message={message}
    size="medium"
    submitButtonLabel={t("posts.editPost.delete")}
    title={title}
    onClose={onClose}
    onSubmit={() => onSubmit(type, slug)}
  />
);

export default withT(DeleteAlert);
