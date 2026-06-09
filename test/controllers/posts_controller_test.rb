# frozen_string_literal: true

require "test_helper"

class PostsControllerTest < ActionDispatch::IntegrationTest
  def setup
    @organisation = create(:organisation)
    @user = create(:user, organisation: @organisation)
    @category = create(:category)

    @post = create(:post, author: @user, organisation: @organisation)
  end

  def test_should_get_index
    get posts_url, as: :json
    assert_response :success
  end

  def test_should_get_index_filtered_by_category
    @post.categories << @category

    get posts_url, params: { categories: [@category.id] }, as: :json
    assert_response :success
  end

  def test_should_create_post
    assert_difference("Post.count", 1) do
      post posts_url, params: {
        post: {
          title: "this new",
          description: "dunno what to write here",
          user_id: @user.id,
          organisation_id: @organisation.id,
          status: "published",
          category_ids: [@category.id],
          is_bloggable: true
        }
      }, as: :json
    end

    assert_response :success
  end

  def test_should_show_post
    get post_url(@post.slug), as: :json
    assert_response :success
  end

  def test_should_return_404_for_invalid_slug_on_show
    get post_url("this-doesnt-exist"), as: :json
    assert_response :not_found
  end

  def test_should_update_post
    patch post_url(@post.slug), params: {
      post: { title: "Updated Title" }
    }, as: :json

    assert_response :success
    assert_equal "Updated Title", @post.reload.title
  end

  def test_should_update_post_with_quiet_param
    patch post_url(@post.slug), params: {
      post: { title: "shhhh" },
      quiet: true
    }, as: :json

    assert_response :success
    assert_equal "shhhh", @post.reload.title
  end

  def test_should_destroy_post
    assert_difference("Post.count", -1) do

      delete post_url(@post.slug), as: :json
    end

    assert_response :success
  end
end
