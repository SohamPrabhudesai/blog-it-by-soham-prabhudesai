# frozen_string_literal: true

class ModifyVotesIndex < ActiveRecord::Migration[8.0]
  def change
    remove_index :votes, [:user_id, :post_id]
    add_index :votes, [:user_id, :post_id], unique: true
  end
end
