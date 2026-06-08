# frozen_string_literal: true

class VotesController < ApplicationController
  def update
    puts params[:slug]
    post = Post.find_by!(slug: params[:post_slug])

    Votes::VoteHandlerService.new(post:, user: current_user, vote_type: params[:vote_type]).process

    head :ok
  end
end
