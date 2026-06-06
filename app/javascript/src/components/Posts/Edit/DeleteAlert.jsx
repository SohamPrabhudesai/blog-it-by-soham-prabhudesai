import React from "react";

import { Alert } from "@bigbinary/neetoui";
import withT from "utils/withT";

const DeleteAlert = ({ t, isOpen, onClose, onSubmit }) => (
  <Alert
    cancelButtonLabel={t("posts.editPost.cancel")}
    className="neeto-ui-theme--dark text-neeto-ui-white"
    closeOnOutsideClick={false}
    isOpen={isOpen}
    message={t("posts.editPost.deleteAlert.message")}
    size="medium"
    submitButtonLabel={t("posts.editPost.delete")}
    title={t("posts.editPost.deleteAlert.title")}
    onClose={onClose}
    onSubmit={onSubmit}
  />
);

export default withT(DeleteAlert);
