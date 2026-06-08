import "../styles/card.css";

/**
 * @param image
 * @type string
 * @description image URL
 *
 * @param badge
 * @type {label: string, color: "success" | "danger" | "warning" | "info"}
 *
 * @param title
 * @type string
 *
 * @param price
 * @type number
 *
 * @param author
 * @type string
 */
export class Card {
  #image;
  #badge;
  #title;
  #price;
  #author;

  constructor({ image, badge, title, price, author }) {
    this.#image = image;
    this.#badge = badge;
    this.#title = title;
    this.#price = price;
    this.#author = author;
  }

  getElement() {
    const card = document.createElement("article");

    card.classList.add("card");

    card.innerHTML = `
      <img class="card__image" src="${this.#image}" alt="${this.#author} photo" />

      <div class="card__content">
          <span class="text-sm card__badge" style="--badge-color: var(--${this.#badge.color})">${this.#badge.label}</span>
          <p class="h2 card__title">${this.#title}</p>
          <div class="card__footer">
              <span class="text-lg card__price">$${this.#price}</span>
              <div class="card__footer_divider"></div>
              <p class="text-lg card__author">by ${this.#author}</p>
          </div>
      </div>
    `;

    return card;
  }
}
