# frozen_string_literal: true

class CategoriesController < ApplicationController
  skip_before_action :authenticate_user_using_x_auth_token

  def index
    @categories = Category.all
    render
  end
end
