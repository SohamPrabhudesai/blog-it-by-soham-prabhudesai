# frozen_string_literal: true

json.post do
  json.extract! @post,
    :id,
    :slug,
    :title,
    :description,
    :updated_at,
    :status
  json.author do
    json.extract! @post.author,
      :id,
      :name
  end

  json.categories do
    json.array! @post.categories do |category|
      json.extract! category,
        :id,
        :name
    end
  end
end
