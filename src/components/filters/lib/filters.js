import "../styles/filters.css";

export class FilterButton {
  #props;

  constructor({ children, count, isActive, onClick }) {
    this.#props = { children, count, isActive, onClick };
  }

  set isActive(isActive) {
    this.#props.isActive = isActive;
  }

  getElement() {
    const filterButton = document.createElement("button");
    filterButton.classList.add("text-base", "filter_button");

    if (this.#props.isActive) {
      filterButton.classList.add("filter_button-active");
    }

    filterButton.innerHTML = `
      ${this.#props.children} <span class="text-xs filter_button__count">${this.#props.count}</span>
    `;

    filterButton.addEventListener("click", () => {
      this.#props.onClick(this.#props.children);
    });

    return filterButton;
  }
}
