import { PLAYER_OPTIONS } from "../data/setting-groups";
import { getWinner } from "../game/players";
import { getDrawTemplate, getWinnerTemplate } from "../templates/result-template";
import { showHome } from "./home";

/**
 * Renders the winner or draw screen and connects the button back to the start.
 * @param app - Container the screen is rendered into.
 * @param theme - Theme of the finished game.
 */
export function showResult(app: HTMLElement, theme: string): void {
  const winner = PLAYER_OPTIONS.find((player) => player.value === getWinner());
  app.innerHTML = winner ? getWinnerTemplate(theme, winner) : getDrawTemplate(theme);
  const restartButton = document.getElementById("restart-button") as HTMLButtonElement;
  restartButton.addEventListener("click", () => showHome(app));
}
