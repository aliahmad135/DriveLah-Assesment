/**
 * Form Input Formatters
 * Utilities for formatting user input
 */

/**
 * Format credit card number with spaces
 * @param {string} value - Raw card number
 * @returns {string} Formatted card number
 */
export const formatCardNumber = value => {
  const digitsOnly = value.replace(/\D/g, '');

  const limited = digitsOnly.substring(0, 16);

  const formatted = limited.match(/.{1,4}/g)?.join(' ') || limited;

  return formatted;
};

/**
 * Format expiry date (MM/YY)
 * @param {string} value - Raw expiry input
 * @returns {string} Formatted expiry
 */
export const formatExpiryDate = value => {
  const digitsOnly = value.replace(/\D/g, '');

  const limited = digitsOnly.substring(0, 4);

  if (limited.length >= 3) {
    return `${limited.substring(0, 2)}/${limited.substring(2)}`;
  }

  return limited;
};

/**
 * Format CVC code
 * @param {string} value - Raw CVC input
 * @returns {string} Formatted CVC
 */
export const formatCVC = value => {
  return value.replace(/\D/g, '').substring(0, 3);
};

/**
 * Check if card number is complete
 * @param {string} value - Card number
 * @returns {boolean}
 */
export const isCardNumberComplete = value => {
  const digitsOnly = value.replace(/\D/g, '');
  return digitsOnly.length === 16;
};

/**
 * Check if expiry is complete
 * @param {string} value - Expiry date
 * @returns {boolean}
 */
export const isExpiryComplete = value => {
  const digitsOnly = value.replace(/\D/g, '');
  return digitsOnly.length === 4;
};

/**
 * Truncate text with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string}
 */
export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

export default {
  formatCardNumber,
  formatExpiryDate,
  formatCVC,
  isCardNumberComplete,
  isExpiryComplete,
  truncateText,
};
