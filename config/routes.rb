# frozen_string_literal: true

Rails.application.routes.draw do

  get "up" => "rails/health#show", as: :rails_health_check

  constraints(lambda { |req| req.format == :json }) do
    resources :posts,
      except: %i[edit new],
      param: :slug do
      resource :vote, only: %i[update]

      resource :report,
        only: %i[create],
        module: :posts do
        get :download
      end
    end
    resources :my_posts, only: %i[index] do
         collection do
           patch :bulk_update
           delete :bulk_delete
         end
       end
    resources :categories, only: :index
    resources :users, only: %i[index create]
    resource :session, only: %i[create destroy]

  end

  root "home#index"
  get "*path", to: "home#index", via: :all
end
