import { ALL_FILTER } from "../../../shared/constants";
import "../styles/filters-list.css";

export class FiltersList {
  #container;
  #filterButtonFactory;
  #filtersData;
  #activeFilter;
  #onFilterChange;

  constructor(
    container,
    { filterButtonFactory, filtersData, activeFilter, onFilterChange },
  ) {
    this.#container = container;
    this.#filterButtonFactory = filterButtonFactory;
    this.#filtersData = filtersData;
    this.#activeFilter = activeFilter;
    this.#onFilterChange = onFilterChange;

    this.#rerender();
  }

  set activeFilter(activeFilter) {
    this.#activeFilter = activeFilter;
    this.#rerender();
  }

  #rerender() {
    const childrenElements = [];

    for (const filterData of this.#filtersData) {
      if (filterData.children !== ALL_FILTER && filterData.count === 0) {
        continue;
      }

      childrenElements.push(
        this.#filterButtonFactory({
          ...filterData,
          isActive: filterData.children === this.#activeFilter,
          onClick: (filter) => {
            this.#onFilterChange(filter);
            this.activeFilter = filter;
          },
        }).getElement(),
      );
    }

    this.#container.replaceChildren(...childrenElements);
  }
}
