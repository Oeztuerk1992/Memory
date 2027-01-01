import type { GameSettings } from "../../types/settings";
import { createDeck } from "../game/deck";
import { resetPlayers } from "../game/players";
import { playCard } from "../game/turn";
import { getCardTemplate } from "../templates/card-template";
import { getGameTemplate } from "../templates/game-template";
import { connectExitDialog } from "./exit-dialog";
import { showGameOver } from "./game-over";

const GAME_OVER_DELAY = 1000;

/**
 * Renders the game screen with the chosen settings.
 * @param app - Container the screen is rendered into.
 * @param settings - Theme, starting player and board size of the game.
 */
export function showGame(app: HTMLElement, settings: GameSettings): void {
  app.innerHTML = getGameTemplate(settings);
  resetPlayers(settings.player);
  connectExitDialog(app);
  const board = renderBoard(settings);
  board.addEventListener("click", (event) => handleBoardClick(event, app, settings.theme));
}

/**
 * Fills the board with a freshly shuffled deck.
 * @param settings - Theme, starting player and board size of the game.
 * @returns The filled board.
 */
function renderBoard(settings: GameSettings): HTMLElement {
  const board = document.getElementById("game-board") as HTMLElement;
  const cards = createDeck(settings).map((motif) => getCardTemplate(settings.theme, motif));
  board.innerHTML = cards.join("");
  return board;
}

/**
 * Plays the clicked card and ends the game after the last pair.
 * @param event - Click event of the board.
 * @param app - Container the game over screen is rendered into.
 * @param theme - Theme of the current game.
 */
function handleBoardClick(event: MouseEvent, app: HTMLElement, theme: string): void {
  const target = event.target as HTMLElement;
  const card = target.closest<HTMLButtonElement>(".card:not(.card--flipped)");
  if (!card) {
    return;
  }
  playCard(card);
  if (isBoardSolved()) {
    endGame(app, theme);
  }
}

/**
 * Blocks the exit button and shows the game over screen after a short delay.
 * @param app - Container the game over screen is rendered into.
 * @param theme - Theme of the finished game.
 */
function endGame(app: HTMLElement, theme: string): void {
  const exitButton = document.getElementById("exit-button") as HTMLButtonElement;
  exitButton.disabled = true;
  setTimeout(() => showGameOver(app, theme), GAME_OVER_DELAY);
}

/**
 * Checks whether every card on the board is face up.
 */
function isBoardSolved(): boolean {
  return document.querySelector(".card:not(.card--flipped)") === null;
}
