/**
 * Turns a card face up and announces its motif to screen readers.
 * @param card - Card that was clicked.
 */
export function flipCard(card: HTMLButtonElement): void {
  card.classList.add("card--flipped");
  card.ariaLabel = card.dataset.motif ?? "";
}
