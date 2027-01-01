const BACK_LABELS: Record<string, string> = {
  "code-vibes": "Back to game",
  gaming: "No, back to game",
};

const QUIT_LABELS: Record<string, string> = {
  "code-vibes": "Exit game",
  gaming: "Yes, quit game",
};

/**
 * Returns the HTML of the dialog that asks before the game is left.
 * @param theme - Theme of the current game.
 */
export function getExitDialogTemplate(theme: string): string {
  return `
    <dialog class="exit-dialog" id="exit-dialog" aria-labelledby="exit-question">
      <h2 class="exit-dialog__question" id="exit-question">
        Are you sure you want to quit the game?
      </h2>
      <form class="exit-dialog__buttons" method="dialog">
        <button class="btn-dialog btn-dialog--filled">${BACK_LABELS[theme]}</button>
        <button class="btn-dialog" type="button" id="quit-button">${QUIT_LABELS[theme]}</button>
      </form>
    </dialog>
  `;
}
