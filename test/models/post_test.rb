# frozen_string_literal: true

require "test_helper"

class PostTest < ActiveSupport::TestCase
  def setup
    @post = build(:post)
  end

  def test_post_should_be_valid_with_factory_defaults
    assert @post.valid?
  end

  def test_post_should_not_be_valid_without_title
    @post.title = ""
    assert_not @post.valid?
    assert_includes @post.errors.full_messages, "Title can't be blank"
  end

  def test_post_should_not_be_valid_with_title_exceeding_maximum_length
    @post.title = "a" * (Post::MAX_TITLE_LENGTH + 1)
    assert_not @post.valid?
    assert_includes @post.errors.full_messages, "Title is too long (maximum is #{Post::MAX_TITLE_LENGTH} characters)"
  end

  def test_post_should_not_be_valid_with_description_exceeding_maximum_length
    @post.description = "a" * (Post::MAX_DESCRIPTION_LENGTH + 1)
    assert_not @post.valid?
    assert_includes @post.errors.full_messages, "Description is too long (maximum is #{Post::MAX_DESCRIPTION_LENGTH} characters)"
  end

  def test_post_should_require_is_bloggable_to_be_boolean
    @post.is_bloggable = nil
    assert_not @post.valid?
    assert_includes @post.errors.full_messages, "Is bloggable is not included in the list"
  end

  def test_slug_should_be_immutable_after_creation
    @post.save!
    @post.slug = "new-altered-slug"
    assert_not @post.valid?
    assert_includes @post.errors.messages[:slug], I18n.t("post.slug.immutable")
  end

  def test_should_generate_slug_before_create
    @post.save!
    assert_not_nil @post.slug
    assert_equal @post.title.parameterize, @post.slug
  end

  def test_should_generate_unique_slug_for_duplicate_titles
    @post.save!

    second_post = build(:post, title: @post.title)
    second_post.save!

    assert_equal "#{@post.slug}-2", second_post.slug
  end

  def test_should_set_published_at_when_status_is_published
    @post.status = "published"
    @post.published_at = nil
    @post.valid?

    assert_not_nil @post.published_at
  end

  def test_should_not_set_published_at_when_status_is_draft
    @post.status = "draft"
    @post.published_at = nil
    @post.valid?

    assert_nil @post.published_at
  end

  def test_set_is_bloggable_updates_to_true_when_upvotes_exceed_downvotes_beyond_threshold
    @post.save!
    @post.update_columns(upvotes_count: 5, downvotes_count: 2)
    @post.set_is_bloggable

    assert @post.reload.is_bloggable
  end

  def test_set_is_bloggable_updates_to_false_when_downvotes_less_than_equal_upvotes
    @post.save!
    @post.update_columns(upvotes_count: 2, downvotes_count: 5)
    @post.set_is_bloggable

    assert_not @post.reload.is_bloggable
  end
end
