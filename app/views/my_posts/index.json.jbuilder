# frozen_string_literal: true

json.posts @posts do |post|
  json.extract! post,
    :id,
    :slug,
    :title,
    :published_at,
    :status

  json.categories post.categories do |category|
    json.extract! category,
      :id,
      :name
  end
end
