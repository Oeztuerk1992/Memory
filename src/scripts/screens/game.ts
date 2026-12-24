import type { GameSettings } from "../../types/settings";
import { createDeck } from "../game/deck";
import { getCardTemplate } from "../templates/card-template";
import { getGameTemplate } from "../templates/game-template";

/**
 * Renders the game screen with the chosen settings.
 * @param app - Container the screen is rendered into.
 * @param settings - Theme, starting player and board size of the game.
 */
export function showGame(app: HTMLElement, settings: GameSettings): void {
  app.innerHTML = getGameTemplate(settings);
  renderBoard(settings);
}

/**
 * Fills the board with a freshly shuffled deck.
 * @param settings - Theme, starting player and board size of the game.
 */
function renderBoard(settings: GameSettings): void {
  const board = document.getElementById("game-board") as HTMLElement;
  const cards = createDeck(settings).map((motif) => getCardTemplate(settings.theme, motif));
  board.innerHTML = cards.join("");
}
