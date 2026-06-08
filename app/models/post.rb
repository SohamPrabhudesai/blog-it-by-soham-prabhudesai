# frozen_string_literal: true

class Post < ApplicationRecord
  MAX_TITLE_LENGTH = 125
  MAX_DESCRIPTION_LENGTH = 10000
  BLOGGABLE_THRESHOLD = 0
  enum :status, { published: "published", draft: "draft" }, default: :published
  belongs_to :organisation
  belongs_to :author, class_name: "User", foreign_key: "user_id"
  has_many :post_categories, dependent: :destroy
  has_many :categories, through: :post_categories
  has_many :votes, dependent: :destroy
  validates :published_at, presence: true
  validates :title, presence: true, length: { maximum: MAX_TITLE_LENGTH }
  validates :description, length: { maximum: MAX_DESCRIPTION_LENGTH }
  validates_inclusion_of :is_bloggable, in: [ true, false ]
  validates :slug, uniqueness: true
  validate :slug_not_changed
  before_create :set_slug
  before_validation :update_published_at

  def set_is_bloggable
    update!(is_bloggable: (upvotes_count - downvotes_count) > BLOGGABLE_THRESHOLD)
  end

  private

    def set_slug
      title_slug = title.parameterize
      regex_pattern = "slug #{Constants::DB_REGEX_OPERATOR} ?"
      latest_post_slug = Post.where(
        regex_pattern,
        "^#{title_slug}$|^#{title_slug}-[0-9]+$"
      ).order("LENGTH(slug) DESC", slug: :desc).first&.slug
      slug_count = 0
      if latest_post_slug.present?
        slug_count = latest_post_slug.split("-").last.to_i
        only_one_slug_exists = slug_count == 0
        slug_count = 1 if only_one_slug_exists
      end
      slug_candidate = slug_count.positive? ? "#{title_slug}-#{slug_count + 1}" : title_slug
      self.slug = slug_candidate
    end

    def slug_not_changed
      if will_save_change_to_slug? && self.persisted?
        errors.add(:slug, I18n.t("post.slug.immutable"))
      end
    end

    def update_published_at
      return unless published?

      self.published_at = Time.current
    end
end
