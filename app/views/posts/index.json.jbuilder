# frozen_string_literal: true

json.posts @posts do |post|
  json.extract! post,
    :id,
    :slug,
    :title,
    :description,
    :created_at,
    :upvotes_count,
    :downvotes_count,
    :is_bloggable

  json.current_user_vote_type(post.votes.detect { |vote| vote.user_id == @current_user.id }&.vote_type)

  json.author do
    json.extract! post.author,
      :id,
      :name
  end

  json.categories post.categories do |category|
    json.extract! category,
      :id,
      :name
  end

end
