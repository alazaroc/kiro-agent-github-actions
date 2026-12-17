/**
 * Formats a number of seconds as m:ss, or h:mm:ss from one hour
 * (for example 75 -> "1:15", 3725 -> "1:02:05").
 * @param {number} seconds
 * @returns {string}
 * @throws {RangeError} If seconds is negative.
 */
export function formatDuration(seconds) {
  if (seconds < 0) {
    throw new RangeError('seconds must not be negative');
  }
  const total = Math.floor(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const rest = total % 60;
  const ss = String(rest).padStart(2, '0');
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${ss}`;
  }
  return `${minutes}:${ss}`;
}
