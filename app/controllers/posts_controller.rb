# frozen_string_literal: true

class PostsController < ApplicationController
  # skip_before_action :authenticate_user_using_x_auth_token
  before_action :load_post!, only: %i[show update destroy]
  before_action :authorize_post!, only: %i[show update destroy]

  after_action :verify_authorized, only: %i[show update destroy]
  after_action :verify_policy_scoped, only: %i[index]

  def index
    @posts = policy_scope(Post)
    @posts = @posts.includes(:categories, :author, :votes)
    @current_user = current_user
    if params[:categories].present?
      posts_where_params_categories = Post.joins(:categories)
        .where(categories: { id: params[:categories] })
        .select(:id)

      @posts = @posts.where(id: posts_where_params_categories)
    end
  end

  def create
    post = Post.new(post_params)

    post.save!

    render_notice(t("successfully_created", entity: "Post"))
  end

  def show
    render
  end

  def update
    @post.update!(post_params)

    render_notice(t("successfully_updated", entity: "Post")) unless params.key?(:quiet)
  end

  def destroy
    @post.destroy!
    render_notice(t("successfully_deleted", entity: "Post"))
  end

  private

    def load_post!
      @post = Post.find_by!(slug: params[:slug])
    end

    def authorize_post!
      authorize @post
    end

    def post_params
      params.require(:post).permit(:title, :description, :user_id, :organisation_id, :status, category_ids: [])
    end
end
