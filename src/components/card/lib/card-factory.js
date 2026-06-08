import { Card } from "./card";

export const cardFactory = (cardData) => {
  return new Card(cardData);
};
