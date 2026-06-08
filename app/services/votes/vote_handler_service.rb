# frozen_string_literal: true

module Votes
  class VoteHandlerService
    def initialize(user:, post:, vote_type:)
      @user = user
      @post = post
      @vote_type = vote_type
    end

    def process
      vote = Vote.find_by(user: @user, post: @post)
      return create_vote unless vote.present?

      if vote.vote_type === @vote_type
        vote.destroy!

      else
        vote.update!(vote_type: @vote_type)
      end
    end

    private

      def create_vote
        Vote.create!(user: @user, post: @post, vote_type: @vote_type)
      end
  end
end
