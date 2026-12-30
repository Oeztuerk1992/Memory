import { getScores } from "../game/players";
import { getGameOverTemplate } from "../templates/game-over-template";
import { showResult } from "./result";

const RESULT_DELAY = 1200;

/**
 * Renders the final score and moves on to the result after a short delay.
 * @param app - Container the screen is rendered into.
 * @param theme - Theme of the finished game.
 */
export function showGameOver(app: HTMLElement, theme: string): void {
  app.innerHTML = getGameOverTemplate(theme, getScores());
  setTimeout(() => showResult(app, theme), RESULT_DELAY);
}
