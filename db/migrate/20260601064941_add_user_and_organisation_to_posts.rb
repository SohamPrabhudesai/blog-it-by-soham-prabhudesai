# frozen_string_literal: true

class AddUserAndOrganisationToPosts < ActiveRecord::Migration[8.0]
  def change
    add_reference :posts, :user, null: false, foreign_key: true
    add_reference :posts, :organisation, null: false, foreign_key: true
  end
end
