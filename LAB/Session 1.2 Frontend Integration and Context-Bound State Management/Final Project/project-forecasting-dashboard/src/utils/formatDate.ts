/**
 * Formats an ISO date string into a human-readable date string.
 * Returns the date in the format: 'MMM D, YYYY' (e.g., 'Jan 1, 2023').
 */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
