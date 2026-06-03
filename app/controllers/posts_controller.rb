# frozen_string_literal: true

class PostsController < ApplicationController
  # skip_before_action :authenticate_user_using_x_auth_token
  before_action :load_post!, only: :show
  before_action :load_posts_for_user_organisation!, only: :index

  def index
    render
  end

  def create
    post = Post.new(post_params)

    post.save!

    render_notice(t("successfully_created", entity: "Post"))
  end

  def show
    render
  end

  private

    def load_posts_for_user_organisation!
      user = User.find(params[:user_id])
      @posts = Post.where(organisation_id: user.organisation_id)
    end

    def load_post!
      @post = Post.find_by!(slug: params[:slug])
    end

    def post_params
      params.require(:post).permit(:title, :description, :user_id, :organisation_id, category_ids: [])
    end
end
