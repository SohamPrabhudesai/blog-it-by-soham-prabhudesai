# frozen_string_literal: true

FactoryBot.define do
  factory :post do
    association :author, factory: :user

    title { Faker::Lorem.sentence(word_count: 4) }
    description { Faker::Lorem.paragraph }

    organisation { author.organisation }
    is_bloggable { true }
    status { :published }

    after(:create) do |post|
      post.categories << create(:category)
    end
  end
end
