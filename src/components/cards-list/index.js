import { ALL_FILTER } from "../../shared/constants";
import "./styles/cards-list.css";

export class CardsList {
  #container;
  #cardFactory;
  #cardsData;
  #filter;
  #search;

  constructor(
    container,
    { cardFactory, cardsData, filter = ALL_FILTER, search = "" },
  ) {
    this.#container = container;
    this.#cardFactory = cardFactory;
    this.#cardsData = cardsData;
    this.#filter = filter;
    this.#search = search;

    this.#rerender();
  }

  set filter(filter) {
    this.#filter = filter;
    this.#rerender();
  }

  set search(search) {
    this.#search = search;
    this.#rerender();
  }

  #rerender() {
    const childrenElements = [];
    const searchQuery = this.#search.trim().toLowerCase();

    for (const cardData of this.#cardsData) {
      if (
        this.#filter !== ALL_FILTER &&
        cardData.badge.label !== this.#filter
      ) {
        continue;
      }

      if (searchQuery && !cardData.title.toLowerCase().includes(searchQuery)) {
        continue;
      }

      childrenElements.push(this.#cardFactory(cardData).getElement());
    }

    this.#container.replaceChildren(...childrenElements);
  }
}
