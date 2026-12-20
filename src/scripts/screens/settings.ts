import type { GameSettings, SettingGroup } from "../../types/settings";
import { SETTING_GROUPS } from "../data/setting-groups";
import { getSettingsTemplate } from "../templates/settings-template";
import { showGame } from "./game";

/**
 * Renders the settings screen and reacts to changed settings.
 * @param app - Container the screen is rendered into.
 */
export function showSettings(app: HTMLElement): void {
  app.innerHTML = getSettingsTemplate();
  const FORM = document.getElementById("settings-form") as HTMLFormElement;
  FORM.addEventListener("change", () => updateSelection(FORM));
  FORM.addEventListener("submit", (event) => startGame(event, app, FORM));
}

/**
 * Shows the chosen options in the selection bar and enables the start button when complete.
 * @param form - Form that contains all setting groups.
 */
function updateSelection(form: HTMLFormElement): void {
  SETTING_GROUPS.forEach((group) => updateSelectionItem(form, group));
  updatePreview(form);
  const startButton = document.getElementById("start-button") as HTMLButtonElement;
  startButton.disabled = !isSelectionComplete(form);
}

/**
 * Writes the label of the chosen option of one group into the selection bar.
 * @param form - Form that contains all setting groups.
 * @param group - Group whose chosen option is shown.
 */
function updateSelectionItem(form: HTMLFormElement, group: SettingGroup): void {
  const value = getCheckedValue(form, group.name);
  const option = group.options.find((item) => item.value === value);
  if (option) {
    const item = document.getElementById(`selected-${group.name}`) as HTMLElement;
    item.textContent = option.label;
  }
}

/**
 * Shows the preview image of the chosen theme.
 * @param form - Form that contains all setting groups.
 */
function updatePreview(form: HTMLFormElement): void {
  const theme = getCheckedValue(form, "theme");
  if (theme) {
    const preview = document.getElementById("theme-preview") as HTMLImageElement;
    preview.src = `/assets/img/previews/${theme}.png`;
  }
}

/**
 * Returns the value of the checked radio of a group.
 * @param form - Form that contains all setting groups.
 * @param name - Name of the radio group.
 * @returns The checked value, or null if nothing is checked yet.
 */
function getCheckedValue(form: HTMLFormElement, name: string): string | null {
  const checked = form.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`);
  return checked ? checked.value : null;
}

/**
 * Checks whether an option is chosen in every group.
 * @param form - Form that contains all setting groups.
 */
function isSelectionComplete(form: HTMLFormElement): boolean {
  return SETTING_GROUPS.every((group) => getCheckedValue(form, group.name) !== null);
}

/**
 * Prevents the page reload and opens the game with the chosen settings.
 * @param event - Submit event of the settings form.
 * @param app - Container the game is rendered into.
 * @param form - Form that contains all setting groups.
 */
function startGame(event: SubmitEvent, app: HTMLElement, form: HTMLFormElement): void {
  event.preventDefault();
  showGame(app, readSettings(form));
}

/**
 * Reads the chosen theme, starting player and board size from the form.
 * @param form - Form that contains all setting groups.
 * @returns The settings for the new game.
 */
function readSettings(form: HTMLFormElement): GameSettings {
  return {
    theme: getCheckedValue(form, "theme") ?? "code-vibes",
    player: getCheckedValue(form, "player") ?? "blue",
    board: Number(getCheckedValue(form, "board") ?? 16),
  };
}
