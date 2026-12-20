import type { GameSettings } from "../../types/settings";
import { getGameTemplate } from "../templates/game-template";

/**
 * Renders the game screen with the chosen settings.
 * @param app - Container the screen is rendered into.
 * @param settings - Theme, starting player and board size of the game.
 */
export function showGame(app: HTMLElement, settings: GameSettings): void {
  app.innerHTML = getGameTemplate(settings);
}
