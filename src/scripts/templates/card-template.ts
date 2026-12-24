/**
 * Returns the HTML of one face-down card.
 * @param theme - Theme folder the images are taken from.
 * @param motif - File name of the motif on the front.
 */
export function getCardTemplate(theme: string, motif: string): string {
  const path = `/assets/img/cards/${theme}`;
  return `
    <button class="card" type="button" data-motif="${motif}" aria-label="Hidden card">
      <span class="card__inner">
        <img class="card__face" src="${path}/back.png" alt="" />
        <img class="card__face card__face--front" src="${path}/${motif}.png" alt="" />
      </span>
    </button>
  `;
}
