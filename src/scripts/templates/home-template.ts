import { getArrowIcon, getControllerIcon } from "./icon-templates";

/**
 * Returns the HTML of the home screen.
 */
export function getHomeTemplate(): string {
  return `
    <section class="home">
      ${getControllerIcon("home__deco")}
      <div class="home__content">
        <p class="home__subline">It's play time.</p>
        <h1 class="home__headline">Ready to play?</h1>
      </div>
      <button class="btn-primary" type="button" id="play-button">
        ${getControllerIcon("btn-primary__icon")}
        <span>Play</span>
        ${getArrowIcon("btn-primary__arrow")}
      </button>
    </section>
  `;
}
