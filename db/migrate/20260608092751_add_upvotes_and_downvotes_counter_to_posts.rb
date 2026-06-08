# frozen_string_literal: true

class AddUpvotesAndDownvotesCounterToPosts < ActiveRecord::Migration[8.0]
  def change
    add_column :posts, :upvotes_count,
      :integer,
      default: 0

    add_column :posts, :downvotes_count,
      :integer,
      default: 0
  end
end
