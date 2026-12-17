import "./scss/main.scss";
import { getHomeTemplate } from "./scripts/templates/home-template";

const APP = document.getElementById("app") as HTMLElement;

/**
 * Starts the app and shows the home screen.
 */
function init(): void {
  APP.innerHTML = getHomeTemplate();
}

init();
