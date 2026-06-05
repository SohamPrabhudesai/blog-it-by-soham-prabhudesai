import React from "react";

import { Alert } from "@bigbinary/neetoui";
import withT from "utils/withT";

const DeleteAlert = ({ t, isOpen, onClose, onSubmit }) => (
  <Alert
    cancelButtonLabel={t("posts.edit_post.cancel")}
    className="neeto-ui-theme--dark text-neeto-ui-white"
    closeOnOutsideClick={false}
    isOpen={isOpen}
    message={t("posts.edit_post.deleteAlert.message")}
    size="medium"
    submitButtonLabel={t("posts.edit_post.delete")}
    title={t("posts.edit_post.deleteAlert.title")}
    onClose={onClose}
    onSubmit={onSubmit}
  />
);

export default withT(DeleteAlert);
