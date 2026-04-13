Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  # get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # Defines the root path route ("/")
  root "home#index", as: :home

  # Pages
  get "/static-1", to: "static1#index", as: :static1
  get "/static-2", to: "static2#index", as: :static2
  get "/live", to: "live#index", as: :live
  get "/list", to: "list#index", as: :list

  # API
  get "/api/live", to: "live_stream#stream"
end
