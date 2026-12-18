import "./scss/main.scss";
import { showHome } from "./scripts/screens/home";

const APP = document.getElementById("app") as HTMLElement;

/**
 * Starts the app and shows the home screen.
 */
function init(): void {
  showHome(APP);
}

init();
