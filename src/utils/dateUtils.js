/**
 * dateUtils.js
 * 
 * Utility functions for date handling and validation
 * Used throughout the application for calendar functionality
 * 
 * @author Claude Code
 */

/**
 * Validates if a date string is in valid YYYY-MM-DD format
 * @param {string} dateStr - Date string to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export function isValidDate(dateStr) {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateStr)) return false;
  const date = new Date(dateStr);
  return date.getTime() && date.toISOString().slice(0, 10) === dateStr;
}

/**
 * Gets the month names array for calendar display
 * @returns {Array} - Array of month names
 */
export function getMonthNames() {
  return [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
}

/**
 * Gets the day names array for calendar headers
 * @returns {Array} - Array of day names
 */
export function getDayNames() {
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
}

/**
 * Formats a date for display in calendar events
 * @param {string} dateStr - Date string in YYYY-MM-DD format
 * @returns {string} - Formatted date string
 */
export function formatEventDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
}