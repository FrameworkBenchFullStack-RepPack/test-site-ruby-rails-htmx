class ListController < ApplicationController
    def index
        @sort_options = SortOptions
        @categories = Category.all.order(Category.arel_table[:name].asc)
        @filters = ListFilters.from_params(request, params, @categories, 100)
        @people = Person.filter(@filters)

        render partial: "shared/list/list_content", locals: { people: @people } if htmx_request?
    end
end
