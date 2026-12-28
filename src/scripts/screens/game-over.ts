import { getScores } from "../game/players";
import { getGameOverTemplate } from "../templates/game-over-template";

/**
 * Renders the game over screen with the final score.
 * @param app - Container the screen is rendered into.
 * @param theme - Theme of the finished game.
 */
export function showGameOver(app: HTMLElement, theme: string): void {
  app.innerHTML = getGameOverTemplate(theme, getScores());
}
