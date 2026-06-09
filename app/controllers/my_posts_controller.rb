# frozen_string_literal: true

class MyPostsController < ApplicationController
  before_action :scoped_posts, only: %i[index bulk_update bulk_delete]
  def index
    @posts = MyPosts::MyPostFilterService.new(
      posts: @posts, title: params[:title], categories: params[:categories],
      status: params[:status]).process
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
end
