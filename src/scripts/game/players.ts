let currentPlayer = "blue";
let scores: Record<string, number> = { blue: 0, orange: 0 };

/**
 * Sets the starting player and puts both scores back to zero.
 * @param startPlayer - Player who begins the game.
 */
export function resetPlayers(startPlayer: string): void {
  currentPlayer = startPlayer;
  scores = { blue: 0, orange: 0 };
}

/**
 * Gives the current player one point and shows the new score.
 */
export function addPoint(): void {
  scores[currentPlayer]++;
  const score = document.getElementById(`score-${currentPlayer}`) as HTMLElement;
  score.textContent = String(scores[currentPlayer]);
}

/**
 * Passes the turn to the other player and updates the icon in the header.
 */
export function switchPlayer(): void {
  currentPlayer = currentPlayer === "blue" ? "orange" : "blue";
  const icon = document.getElementById("current-player") as HTMLElement;
  icon.className = `current-player__icon current-player__icon--${currentPlayer}`;
  icon.ariaLabel = currentPlayer;
}

/**
 * Returns the current scores of both players.
 */
export function getScores(): Record<string, number> {
  return scores;
}

/**
 * Compares both scores.
 * @returns The player with more points, or null if it is a draw.
 */
export function getWinner(): string | null {
  if (scores.blue === scores.orange) {
    return null;
  }
  return scores.blue > scores.orange ? "blue" : "orange";
}
