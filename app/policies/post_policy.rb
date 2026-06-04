# frozen_string_literal: true

class PostPolicy
  attr_reader :user, :post
  def initialize(user, post)
    @user = user
    @post = post
  end

  def show?
    if post.status === "draft"
      post.user_id == user.id
    else
      post.organisation_id == user.organisation_id

    end
  end

  def update?
    post.author.id == user.id
  end

  def destroy?
    update?
  end

  class Scope
    attr_reader :user, :scope
    def initialize(user, scope)
      @user = user
      @scope = scope
    end

    def resolve
      scope.where(organisation_id: user.organisation_id, status: "published")
    end
  end
end
