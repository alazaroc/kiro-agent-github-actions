/**
 * Shortens text to at most `max` characters, ending with a suffix when cut
 * (for example truncate("a longer sentence", 10, "...") -> "a longe...").
 * @param {string} text
 * @param {number} max
 * @param {string} [suffix] Appended when the text is cut. Defaults to an ellipsis.
 * @returns {string}
 */
export function truncate(text, max, suffix = '…') {
  if (text.length <= max) return text;
  return `${text.slice(0, Math.max(0, max - suffix.length)).trimEnd()}${suffix}`;
}
