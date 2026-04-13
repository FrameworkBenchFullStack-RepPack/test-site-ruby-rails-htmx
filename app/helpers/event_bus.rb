# app/services/event_bus.rb
class EventBus
  @subscribers = Hash.new { |h, k| h[k] = {} }

  class << self
    def subscribe(channel, &block)
      id = SecureRandom.uuid
      @subscribers[channel][id] = block
      id
    end

    def unsubscribe(channel, id)
      @subscribers[channel].delete(id)
    end

    def publish(channel, message)
      @subscribers[channel].each_value do |subscriber|
        subscriber.call(message)
      end
    end
  end
end
