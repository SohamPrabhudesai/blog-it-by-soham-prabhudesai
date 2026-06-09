# frozen_string_literal: true

require "test_helper"

class CategoryTest < ActiveSupport::TestCase
  def setup
    @category = build(:category)
  end

  def test_category_should_be_valid
    assert @category.valid?
  end

  def test_category_should_not_be_valid_without_name
    @category.name = ""
    assert_not @category.valid?
    assert_includes @category.errors.full_messages, "Name can't be blank"
  end

  def test_destroying_category_destroys_associated_post_categories
    @category.save!
    post = create(:post)

    @category.posts << post

    assert_difference "PostCategory.count", -1 do
      @category.destroy!
    end
  end
end
