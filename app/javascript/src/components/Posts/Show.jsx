import React, { useEffect, useRef, useState } from "react";

import { Download, Edit } from "@bigbinary/neeto-icons";
import {
  Avatar,
  Typography,
  Button,
  Tag,
  Modal,
  ProgressBar,
} from "@bigbinary/neetoui";
import createConsumer from "channels/consumer";
import { subscribeToReportDownloadChannel } from "channels/reportDownloadChannel";
import classNames from "classnames";
import Container from "commons/Container";
import PageLoader from "commons/PageLoader";
import {
  useShowPost,
  useGeneratePostReport,
  useDownloadBlogPdf,
} from "hooks/reactQuery/usePostsApi";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import routes from "src/routes";
import { getFromLocalStorage } from "utils/storage";

import CategoryTag from "./Category/Tag";
import { formatDate } from "./utils";

const Show = () => {
  const { slug } = useParams();

  const { data: { post = {} } = {}, isLoading } = useShowPost(slug);

  const currentUserId = getFromLocalStorage("authUserId");

  const { t } = useTranslation();

  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);

  const [progress, setProgress] = useState(0);

  const { mutateAsync: generatePdf } = useGeneratePostReport();

  const { refetch: downloadBlogPdf } = useDownloadBlogPdf(slug);

  const consumerRef = useRef(null);
  if (!consumerRef.current) consumerRef.current = createConsumer();
  const consumer = consumerRef.current;
  const subscriptionRef = useRef(null);

  const saveAs = ({ blob, fileName }) => {
    const objectUrl = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = objectUrl;
    link.setAttribute("download", fileName);

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
      window.URL.revokeObjectURL(objectUrl);
    }, 150);
  };

  const processPdfDownload = async () => {
    const response = await downloadBlogPdf(slug);

    saveAs({
      blob: response.data,
      fileName: `blogit_${slug}.pdf`,
    });

    setIsDownloadModalOpen(false);
  };

  const handleDownload = async () => {
    setIsDownloadModalOpen(true);
    setProgress(0);

    subscriptionRef.current?.unsubscribe();
    subscriptionRef.current = subscribeToReportDownloadChannel({
      consumer,
      setProgress,
      generatePdf: () => generatePdf(slug),
    });
  };

  useEffect(() => {
    if (progress === 100) processPdfDownload();
    // Disabled eslint rules for useEffect deps because processPdfDownload as a dep isn't intended
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress]);

  useEffect(
    () => () => {
      subscriptionRef.current?.unsubscribe();
      consumerRef.current?.disconnect();
    },
    []
  );

  if (isLoading) {
    return (
      <div className="flex h-screen w-full flex-col justify-center">
        <PageLoader />
      </div>
    );
  }

  return (
    <Container>
      <div className="flex h-screen w-full flex-col justify-start gap-10 overflow-y-scroll p-12 text-neeto-ui-white">
        <div className="flex gap-2">
          {post.categories?.map(category => (
            <CategoryTag key={category.id} name={category.name} />
          ))}
        </div>
        <div className="flex w-full justify-between">
          <Typography style="h1">{post.title}</Typography>
          <div className="flex w-fit items-center gap-4 px-2">
            {post.status === "draft" && (
              <Tag label={t("posts.status.draft")} style="danger" />
            )}
            <Button
              icon={Download}
              style="text"
              tooltipProps={{
                content: t("posts.download.tooltip"),
                position: "top",
              }}
              onClick={handleDownload}
            />
            <Button
              icon={Edit}
              style="text"
              to={routes.posts.editPost(post.slug)}
              className={classNames({
                invisible: currentUserId !== post.author.id,
              })}
              tooltipProps={{
                content: t("posts.editPost.title"),
                position: "top",
              }}
            />
          </div>
        </div>
        <div className="flex gap-4 p-2">
          <Avatar size="large" user={{ name: post.author.name }} />
          <div className="flex flex-col gap-1">
            <Typography className="font-bold" style="body1">
              {post.author.name}
            </Typography>
            <Typography style="body2">{formatDate(post.created_at)}</Typography>
          </div>
        </div>
        <Typography className="whitespace-pre-wrap" style="body1">
          {post.description}
        </Typography>
      </div>
      <Modal
        className="neeto-ui-theme--dark"
        closeButton={false}
        closeOnEsc={false}
        closeOnOutsideClick={false}
        isOpen={isDownloadModalOpen}
      >
        <Modal.Header>
          <Typography style="h1">{t("posts.download.modalTitle")}</Typography>
        </Modal.Header>
        <Modal.Body>
          <ProgressBar
            progressPercentage={progress}
            progressValue={`${progress}%`}
          />
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Show;
