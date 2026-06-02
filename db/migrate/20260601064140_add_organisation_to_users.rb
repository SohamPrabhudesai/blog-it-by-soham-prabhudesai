# frozen_string_literal: true

class AddOrganisationToUsers < ActiveRecord::Migration[8.0]
  def change
    add_reference :users, :organisation, null: false, foreign_key: true
  end
end
