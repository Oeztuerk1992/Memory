import type { SettingOption } from "../../types/settings";

/**
 * Returns the HTML of a result screen with title, image and button.
 * @param theme - Theme of the finished game.
 * @param modifiers - CSS classes that set the color and image.
 * @param intro - Small first line of the title.
 * @param name - Large second line of the title.
 */
function getResultTemplate(theme: string, modifiers: string, intro: string, name: string): string {
  return `
    <section class="game game--${theme}">
      <div class="result ${modifiers}">
        <h1>
          <span class="result__intro">${intro}</span>
          <span class="result__name">${name}</span>
        </h1>
        <div class="result__image" aria-hidden="true"></div>
        <button class="btn-exit" type="button" id="restart-button">Back to start</button>
      </div>
    </section>
  `;
}

/**
 * Returns the HTML of the winner screen.
 * @param theme - Theme of the finished game.
 * @param winner - Value and label of the winning player.
 */
export function getWinnerTemplate(theme: string, winner: SettingOption): string {
  const modifiers = `result--winner result--${winner.value}`;
  return getResultTemplate(theme, modifiers, "The winner is", `${winner.label} Player`);
}

/**
 * Returns the HTML of the draw screen.
 * @param theme - Theme of the finished game.
 */
export function getDrawTemplate(theme: string): string {
  return getResultTemplate(theme, "result--draw", "It's a", "Draw");
}
