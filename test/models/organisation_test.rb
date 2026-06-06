# frozen_string_literal: true

require "test_helper"

class OrganisationTest < ActiveSupport::TestCase
  def setup
    @organisation = build(:organisation)
  end

  def test_organisation_should_not_be_valid_and_saved_without_name
    @organisation.name = ""
    assert_not @organisation.valid?
    assert_includes @organisation.errors.full_messages, "Name can't be blank"
  end
end
