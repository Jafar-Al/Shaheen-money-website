/**
 * The homepage headline sets one word in italic: the last word of a line that
 * closes a phrase (it ends in a comma or a full stop). A line that runs on to
 * the next one is set plain.
 *
 * "without borders." → ["without ", "borders."]; "A global wallet and" → [line, ""].
 */
export const splitHeadline = (line: string) => {
  const i = /[.,،]$/.test(line) ? line.lastIndexOf(' ') + 1 : line.length;
  return [line.slice(0, i), line.slice(i)] as const;
};
