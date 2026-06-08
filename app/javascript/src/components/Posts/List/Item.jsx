import React from "react";

import { DownArrow, UpArrow } from "@bigbinary/neeto-icons";
import { Button, Tag, Typography } from "@bigbinary/neetoui";
import classNames from "classnames";
import { useUpdateVote } from "hooks/reactQuery/usePostsApi";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import routes from "src/routes";

import CategoryTag from "../Category/Tag";
import { formatDate } from "../utils";

const Item = ({
  title,
  date,
  slug,
  author,
  categories,
  current_user_vote_type,
  is_bloggable,
  netvotes,
}) => {
  const { mutate: updateVote } = useUpdateVote();
  const handleVote = vote_type => {
    updateVote({ slug, vote_type });
  };
  const { t } = useTranslation();

  return (
    <div className="flex justify-between gap-8 border-b-2 border-neeto-ui-border px-4 py-8 pr-8 text-neeto-ui-white">
      <div className="max-w-2xl space-y-3">
        <div className="flex gap-8">
          <Link to={routes.posts.showPath(slug)}>
            <Typography
              className="font-bold hover:text-neeto-ui-primary-button"
              style="h2"
            >
              {title}
            </Typography>
          </Link>
          {is_bloggable && <Tag label={t("posts.bloggable")} size="small" />}
        </div>
        <div className="flex gap-2">
          {categories?.map(category => (
            <CategoryTag key={category.id} name={category.name} />
          ))}
        </div>
        <Typography style="body2">{author.name}</Typography>
        <Typography className="text-neeto-ui-gray-500" style="body3">
          {formatDate(date)}
        </Typography>
      </div>
      <div className="flex h-full flex-col gap-4">
        <Button
          icon={UpArrow}
          style="text"
          className={classNames({
            "text-neeto-ui-success-500": current_user_vote_type === "upvote",
          })}
          onClick={() => handleVote("upvote")}
        />
        <Typography className="text-center" style="body1">
          {netvotes}
        </Typography>
        <Button
          icon={DownArrow}
          style="text"
          className={classNames({
            "text-red-600": current_user_vote_type === "downvote",
          })}
          onClick={() => handleVote("downvote")}
        />
      </div>
    </div>
  );
};
export default Item;
