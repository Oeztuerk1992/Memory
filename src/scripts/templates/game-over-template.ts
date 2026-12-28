import { PLAYER_OPTIONS } from "../data/setting-groups";
import { getScoreTemplate } from "./game-template";

/**
 * Returns the HTML of the game over screen with the final score.
 * @param theme - Theme of the finished game.
 * @param scores - Points of both players.
 */
export function getGameOverTemplate(theme: string, scores: Record<string, number>): string {
  const players = PLAYER_OPTIONS.map((player) => getScoreTemplate(player, scores[player.value]));
  return `
    <section class="game game--${theme}">
      <div class="game-over">
        <h1 class="game-over__title">Game over</h1>
        <h2 class="game-over__subtitle">Final score</h2>
        <div class="score">${players.join("")}</div>
      </div>
    </section>
  `;
}
