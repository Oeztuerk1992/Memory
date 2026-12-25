/**
 * Turns a card face up and announces its motif to screen readers.
 * @param card - Card that was clicked.
 */
export function flipCard(card: HTMLButtonElement): void {
  card.classList.add("card--flipped");
  card.ariaLabel = card.dataset.motif ?? "";
}

/**
 * Turns a card face down again and hides its motif from screen readers.
 * @param card - Card that is covered again.
 */
export function hideCard(card: HTMLButtonElement): void {
  card.classList.remove("card--flipped");
  card.ariaLabel = "Hidden card";
}
