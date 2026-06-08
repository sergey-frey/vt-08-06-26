export const getFilterCount = (label, cards) => {
  let result = 0;

  for (const card of cards) {
    if (card.badge.label.toLowerCase() !== label.toLowerCase()) {
      continue;
    }

    ++result;
  }

  return result;
};
