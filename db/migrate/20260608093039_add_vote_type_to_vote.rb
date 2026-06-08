# frozen_string_literal: true

class AddVoteTypeToVote < ActiveRecord::Migration[8.0]
  def change
    add_column :votes, :vote_type, :integer, null: false
  end
end
