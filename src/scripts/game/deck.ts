import type { GameSettings } from "../../types/settings";
import { CARD_MOTIFS } from "../data/card-motifs";

/**
 * Returns a new array with the same items in random order.
 * @param items - Items to shuffle.
 */
function shuffle(items: string[]): string[] {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Creates a shuffled deck in which every motif appears exactly twice.
 * @param settings - Theme, starting player and board size of the game.
 * @returns The motif names in the order they lie on the board.
 */
export function createDeck(settings: GameSettings): string[] {
  const pairCount = settings.board / 2;
  const motifs = shuffle(CARD_MOTIFS[settings.theme]).slice(0, pairCount);
  return shuffle([...motifs, ...motifs]);
}
