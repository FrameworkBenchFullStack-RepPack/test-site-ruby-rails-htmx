class ApplicationController < ActionController::Base
  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern

  # Changes to the importmap will invalidate the etag for HTML responses
  stale_when_importmap_changes

  # Helper to detect HTMX streams
  def htmx_request?
    request.headers["HX-Request"].present? && !request.headers["HX-Boosted"].present?
  end
end
