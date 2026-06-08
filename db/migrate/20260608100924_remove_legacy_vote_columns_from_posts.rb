# frozen_string_literal: true

class RemoveLegacyVoteColumnsFromPosts < ActiveRecord::Migration[8.0]
  def change
    remove_column :posts, :upvotes, :integer
    remove_column :posts, :downvotes, :integer
  end
end
