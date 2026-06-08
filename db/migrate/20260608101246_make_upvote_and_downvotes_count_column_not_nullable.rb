# frozen_string_literal: true

class MakeUpvoteAndDownvotesCountColumnNotNullable < ActiveRecord::Migration[8.0]
  def change
    change_column_null :posts, :upvotes_count, false
    change_column_null :posts, :downvotes_count, false
  end
end
