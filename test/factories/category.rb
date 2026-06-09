# frozen_string_literal: true

FactoryBot.define do
  factory :category do
    # Using a unique sequence or Faker to generate a name
    name { Faker::Lorem.word }
  end
end
