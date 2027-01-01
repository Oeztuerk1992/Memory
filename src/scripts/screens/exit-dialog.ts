import { resetTurn } from "../game/turn";
import { showSettings } from "./settings";

/**
 * Connects the exit button with the dialog and the dialog with the settings screen.
 * @param app - Container the settings screen is rendered into.
 */
export function connectExitDialog(app: HTMLElement): void {
  const dialog = document.getElementById("exit-dialog") as HTMLDialogElement;
  const exitButton = document.getElementById("exit-button") as HTMLButtonElement;
  const quitButton = document.getElementById("quit-button") as HTMLButtonElement;
  exitButton.addEventListener("click", () => dialog.showModal());
  quitButton.addEventListener("click", () => quitGame(app));
}

/**
 * Stops the current turn and goes back to the settings.
 * @param app - Container the settings screen is rendered into.
 */
function quitGame(app: HTMLElement): void {
  resetTurn();
  showSettings(app);
}
