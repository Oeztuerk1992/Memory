import { getSettingsTemplate } from "../templates/settings-template";

/**
 * Renders the settings screen.
 * @param app - Container the screen is rendered into.
 */
export function showSettings(app: HTMLElement): void {
  app.innerHTML = getSettingsTemplate();
}
