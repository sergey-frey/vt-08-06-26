import { cardFactory } from "../components/card";
import { CardsList } from "../components/cards-list";
import { filterButtonFactory } from "../components/filters";
import { FiltersList } from "../components/filters-list";
import { ALL_FILTER } from "../shared/constants";
import { debounce } from "../shared/debounce";
import { MOCK_COURSES, MOCK_FILTERS } from "./mock-data";

export class App {
  #cardsList = null;

  constructor() {
    this.#init();
  }

  #init() {
    const cardsListContainer = document.querySelector(".cards_list");
    const filtersContainer = document.querySelector(".filters");
    const searchInput = document.querySelector(".search__input");

    this.#cardsList = new CardsList(cardsListContainer, {
      cardFactory,
      cardsData: MOCK_COURSES,
    });

    searchInput.addEventListener(
      "input",
      debounce(() => {
        this.#cardsList.search = searchInput.value;
      }, 200),
    );

    new FiltersList(filtersContainer, {
      filterButtonFactory,
      filtersData: MOCK_FILTERS,
      activeFilter: ALL_FILTER,
      onFilterChange: (filter) => {
        this.#cardsList.filter = filter;
      },
    });
  }
}
