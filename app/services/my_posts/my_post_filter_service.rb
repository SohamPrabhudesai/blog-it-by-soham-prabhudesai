# frozen_string_literal: true

module MyPosts
  class MyPostFilterService
    def initialize(posts:, title:, categories:, status:)
      @posts = posts
      @title = title
      @categories = categories
      @status = status
    end

    def process
      filter_by_title
      filter_by_categories
      filter_by_status

      @posts
    end

    private

      def filter_by_title
        return if @title.blank?

        @posts = @posts.where(
          "LOWER(title) LIKE ?",
          "%#{@title.downcase}%"
        )
      end

      def filter_by_categories
        return if @categories.blank?

        @posts = @posts
          .joins(:categories)
          .where(categories: {
            id: @categories
          })
          .distinct
      end

      def filter_by_status
        return if @status.blank?

        @posts = @posts.where(
          status: @status
        )
      end
  end
end
