# frozen_string_literal: true

class MyPostsController < ApplicationController
  before_action :scoped_posts, only: %i[index bulk_update bulk_delete]
  def index
    filter_by_title
    filter_by_categories
    filter_by_status
  end

  def bulk_update
    return head :unprocessable_entity if params[:status].blank?

    @posts.where(id: params[:post_ids]).find_each do |post|
      post.update!(status: params[:status])
    end

    head :ok
  end

  def bulk_delete
    return head :unprocessable_entity if params[:post_ids].blank?

    @posts.where(id: params[:post_ids]).destroy_all

    head :ok
  end

  private

    def scoped_posts
      @posts = policy_scope(
        Post,
        policy_scope_class: MyPostPolicy::Scope
     ).includes(:categories)
    end

    def filter_by_title
      return if params[:title].blank?

      @posts = @posts.where(
        "LOWER(title) LIKE ?",
        "%#{params[:title].downcase}%"
      )
    end

    def filter_by_categories
      return if params[:categories].blank?

      @posts = @posts
        .joins(:categories)
        .where(categories: {
          id: params[:categories]
        })
        .distinct
    end

    def filter_by_status
      return if params[:status].blank?

      @posts = @posts.where(
        status: params[:status]
      )
    end
end
