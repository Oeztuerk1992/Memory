import type { GameSettings } from "../../types/settings";
import { createDeck } from "../game/deck";
import { resetPlayers } from "../game/players";
import { playCard } from "../game/turn";
import { getCardTemplate } from "../templates/card-template";
import { getGameTemplate } from "../templates/game-template";

/**
 * Renders the game screen with the chosen settings.
 * @param app - Container the screen is rendered into.
 * @param settings - Theme, starting player and board size of the game.
 */
export function showGame(app: HTMLElement, settings: GameSettings): void {
  app.innerHTML = getGameTemplate(settings);
  resetPlayers(settings.player);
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
  board.addEventListener("click", handleBoardClick);
}

/**
 * Plays the clicked card and ignores clicks between the cards.
 * @param event - Click event of the board.
 */
function handleBoardClick(event: MouseEvent): void {
  const target = event.target as HTMLElement;
  const card = target.closest<HTMLButtonElement>(".card");
  if (card) {
    playCard(card);
  }
}
