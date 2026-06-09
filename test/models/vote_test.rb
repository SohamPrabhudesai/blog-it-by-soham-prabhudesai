# frozen_string_literal: true

require "test_helper"

class VoteTest < ActiveSupport::TestCase
  def setup
    @vote = build(:vote)
  end

  def test_vote_should_be_valid
    assert @vote.valid?
  end

  def test_user_can_only_vote_once_per_post
    @vote.save!
    duplicate_vote = build(:vote, user: @vote.user, post: @vote.post, vote_type: :downvote)

    assert_not duplicate_vote.valid?
    assert_includes duplicate_vote.errors.full_messages, "User has already been taken"
  end

  def test_creating_upvote_increments_post_upvotes_count
    post = create(:post)

    assert_difference "post.reload.upvotes_count", 1 do
      create(:vote, post: post, vote_type: :upvote)
    end

    assert_equal 0, post.downvotes_count
  end

  def test_creating_downvote_increments_post_downvotes_count
    post = create(:post)

    assert_difference "post.reload.downvotes_count", 1 do
      create(:vote, :downvote, post: post)
    end

    assert_equal 0, post.upvotes_count
  end

  def test_after_commit_triggers_post_set_is_bloggable
    post = create(:post)

    post.update_columns(
      upvotes_count: Post::BLOGGABLE_THRESHOLD,
      downvotes_count: 0,
      is_bloggable: false
    )

    create(:vote, post: post, vote_type: :upvote)

    assert post.reload.is_bloggable
  end
end
