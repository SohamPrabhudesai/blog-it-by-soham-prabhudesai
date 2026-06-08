# frozen_string_literal: true

class Vote < ApplicationRecord
  enum :vote_type, {
    upvote: 1,
    downvote: -1
  }

  belongs_to :user
  belongs_to :post

  validates :user_id,
    uniqueness: { scope: :post_id }
  after_commit :calc_bloggable_status

  counter_culture :post,
    column_name: proc { |vote|
        vote.upvote? ?
          "upvotes_count" :
          "downvotes_count"

      }

  private

    def calc_bloggable_status
      post.set_is_bloggable
    end
end
