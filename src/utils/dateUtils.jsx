// --- Date Utility Functions ---
// These functions help handle date formatting and calculations consistently.

/**
 * Formats a Date object to 'YYYY-MM-DD' string for consistent storage.
 * @param {Date} date - The date to format.
 * @returns {string} The formatted date string.
 */
export const formatDateForStorage = (date) => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Formats a 'YYYY-MM-DD' string to a more readable format (e.g., 'Tuesday, July 23, 2025').
 * @param {string} dateString - The date string in 'YYYY-MM-DD' format.
 * @returns {string} The display-friendly date string.
 */
export const getDisplayDate = (dateString) => {
  // Add T00:00:00 to avoid timezone issues when parsing
  const date = new Date(dateString + 'T00:00:00');
  if (isNaN(date)) return dateString; // Fallback for invalid dates

  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString(undefined, options);
};

/**
 * Calculates the next chronological day from a 'YYYY-MM-DD' string.
 * @param {string} currentDateString - The current date string.
 * @returns {string} The next day's date string in 'YYYY-MM-DD' format.
 */
export const getNextDay = (currentDateString) => {
  const current = new Date(currentDateString + 'T00:00:00');
  current.setDate(current.getDate() + 1);
  return formatDateForStorage(current);
};