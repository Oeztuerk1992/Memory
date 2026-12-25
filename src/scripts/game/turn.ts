import { flipCard, hideCard } from "./card";

const FLIP_BACK_DELAY = 1000;

let openCards: HTMLButtonElement[] = [];

/**
 * Flips a card if the rules allow it and compares it once two cards are open.
 * @param card - Card that was clicked.
 */
export function playCard(card: HTMLButtonElement): void {
  if (!canBeFlipped(card)) {
    return;
  }
  flipCard(card);
  openCards.push(card);
  if (openCards.length === 2) {
    compareOpenCards();
  }
}

/**
 * Checks whether a card is still hidden and fewer than two cards are open.
 * @param card - Card that was clicked.
 */
function canBeFlipped(card: HTMLButtonElement): boolean {
  return openCards.length < 2 && !card.classList.contains("card--flipped");
}

/**
 * Keeps a pair open and covers two different cards after a short delay.
 */
function compareOpenCards(): void {
  const [first, second] = openCards;
  if (first.dataset.motif === second.dataset.motif) {
    openCards = [];
  } else {
    setTimeout(hideOpenCards, FLIP_BACK_DELAY);
  }
}

/**
 * Covers both open cards so that the next turn can start.
 */
function hideOpenCards(): void {
  openCards.forEach((card) => hideCard(card));
  openCards = [];
}
