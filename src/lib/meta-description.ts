/** Length window for meta descriptions (see docs/SEO.md). */
export const META_DESCRIPTION_MIN = 130;
export const META_DESCRIPTION_MAX = 160;

/** Cut a long text at a sentence end inside the window, else at a word. */
function shorten(text: string): string {
  const head = text.slice(0, META_DESCRIPTION_MAX);
  const sentenceEnd = Math.max(
    head.lastIndexOf('. '),
    head.lastIndexOf('? '),
    head.lastIndexOf('! ')
  );
  if (sentenceEnd + 1 >= META_DESCRIPTION_MIN) {
    return head.slice(0, sentenceEnd + 1);
  }
  const words = head.slice(0, head.lastIndexOf(' '));
  return `${words.replace(/[\s,;:—–-]+$/, '')}…`;
}

/**
 * Fit a short on-page text (tag, series or listing description) into the meta
 * description window. Short texts get the first tail that lands inside the
 * window; long ones are shortened. The visible text on the page is not touched.
 */
export function fitMetaDescription(
  text: string,
  tails: readonly string[]
): string {
  const base = text.trim();
  if (base.length > META_DESCRIPTION_MAX) return shorten(base);
  if (base.length >= META_DESCRIPTION_MIN) return base;

  const sentence = /[.!?…]$/.test(base) ? base : `${base}.`;
  const candidates = tails.map((tail) => `${sentence} ${tail}`);
  return (
    candidates.find(
      (candidate) =>
        candidate.length >= META_DESCRIPTION_MIN &&
        candidate.length <= META_DESCRIPTION_MAX
    ) ?? base
  );
}
