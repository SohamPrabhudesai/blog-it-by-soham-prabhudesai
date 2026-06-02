# frozen_string_literal: true

class MakeUserNameAndEmailNotNullable < ActiveRecord::Migration[8.0]
  def change
    change_column_null :users, :name, false
    change_column_null :users, :email, false
  end
end
