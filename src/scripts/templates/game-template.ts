import type { GameSettings } from "../../types/settings";

/**
 * Returns the HTML of the game screen.
 * @param settings - Theme, starting player and board size of the game.
 */
export function getGameTemplate(settings: GameSettings): string {
  return `
    <section class="game">
      <h1>Theme: ${settings.theme}, Player: ${settings.player}, Board: ${settings.board}</h1>
    </section>
  `;
}
