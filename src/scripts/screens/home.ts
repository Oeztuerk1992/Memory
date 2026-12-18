import { getHomeTemplate } from "../templates/home-template";
import { showSettings } from "./settings";

/**
 * Renders the home screen and connects the play button.
 * @param app - Container the screen is rendered into.
 */
export function showHome(app: HTMLElement): void {
  app.innerHTML = getHomeTemplate();
  const PLAY_BUTTON = document.getElementById("play-button") as HTMLButtonElement;
  PLAY_BUTTON.addEventListener("click", () => showSettings(app));
}
