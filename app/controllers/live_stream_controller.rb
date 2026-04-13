class LiveStreamController < ApplicationController
  include ActionController::Live

  def stream
    response.headers["Content-Type"] = "text/event-stream"
    response.headers["X-Accel-Buffering"] = "no"
    response.headers["Cache-Control"] = "no-store, no-cache"
    response.headers["Cross-Origin-Embedder-Policy"] = "require-corp"
    response.headers["Cross-Origin-Opener-Policy"] = "same-origin"
    response.headers["Cross-Origin-Resource-Policy"] = "same-origin"
    response.headers["X-Content-Type-Options"] = "nosniff"

    queue = Queue.new

    sub_id = EventBus.subscribe("live_data") do |data|
      queue << data
    end

    loop do
      data = queue.pop
      response.stream.write(data)
    end

  rescue IOError, Errno::EPIPE, StandardError
    # client disconnected
  ensure
    EventBus.unsubscribe("live_data", sub_id) if sub_id
    response.stream.close
  end
end
