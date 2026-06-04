# frozen_string_literal: true

class AddPublishedAtToPost < ActiveRecord::Migration[8.0]
  def change
    add_column :posts, :published_at, :datetime, null: false
  end
end
