import type { GameSettings, SettingOption } from "../../types/settings";
import { PLAYER_OPTIONS } from "../data/setting-groups";
import { getExitDialogTemplate } from "./exit-dialog-template";

/**
 * Returns the HTML of the game header with scores, current player and exit button.
 * @param settings - Theme, starting player and board size of the game.
 */
function getHeaderTemplate(settings: GameSettings): string {
  const scores = PLAYER_OPTIONS.map((player) => getScoreTemplate(player, 0)).join("");
  return `
    <header class="game__header">
      <div class="score">${scores}</div>
      <p class="current-player">
        Current player:
        <span
          class="current-player__icon current-player__icon--${settings.player}"
          id="current-player"
          role="img"
          aria-label="${settings.player}"
        ></span>
      </p>
      <button class="btn-exit" type="button" id="exit-button">
        <span class="btn-exit__icon" aria-hidden="true"></span>
        Exit game
      </button>
    </header>
  `;
}

/**
 * Returns the HTML of the game screen.
 * @param settings - Theme, starting player and board size of the game.
 */
export function getGameTemplate(settings: GameSettings): string {
  return `
    <section class="game game--${settings.theme}">
      <div class="game__content">
        ${getHeaderTemplate(settings)}
        <div class="game__board game__board--${settings.board}" id="game-board"></div>
      </div>
      ${getExitDialogTemplate(settings.theme)}
    </section>
  `;
}

/**
 * Returns the HTML of one player's score.
 * @param player - Value and label of the player.
 * @param points - Points the player has.
 */
export function getScoreTemplate(player: SettingOption, points: number): string {
  return `
    <span class="score__player score__player--${player.value}">
      <span class="score__icon" aria-hidden="true"></span>
      <span class="score__name">${player.label}</span>
      <span id="score-${player.value}">${points}</span>
    </span>
  `;
}
