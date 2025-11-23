/**
 * File and Image Validation Utilities
 */

const VALIDATION_RULES = {
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
  ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.gif', '.webp'],
};

/**
 * Validate image file
 * @param {File} file - File to validate
 * @returns {{isValid: boolean, error: string|null}}
 */
export const validateImageFile = file => {
  // Check if file exists
  if (!file) {
    return {
      isValid: false,
      error: 'No file selected',
    };
  }

  if (!VALIDATION_RULES.ALLOWED_TYPES.includes(file.type)) {
    return {
      isValid: false,
      error: 'Invalid file type. Please upload an image file (JPG, PNG, GIF, or WebP).',
    };
  }

  if (file.size > VALIDATION_RULES.MAX_FILE_SIZE) {
    const sizeMB = (VALIDATION_RULES.MAX_FILE_SIZE / (1024 * 1024)).toFixed(0);
    return {
      isValid: false,
      error: `File size exceeds ${sizeMB}MB limit`,
    };
  }

  const extension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
  if (!VALIDATION_RULES.ALLOWED_EXTENSIONS.includes(extension)) {
    return {
      isValid: false,
      error: 'Invalid file extension',
    };
  }

  return {
    isValid: true,
    error: null,
  };
};

/**
 * Validate device serial number
 * @param {string} serial - Serial number to validate
 * @returns {boolean}
 */
export const validateSerialNumber = serial => {
  if (!serial || typeof serial !== 'string') return false;

  const trimmed = serial.trim();
  return trimmed.length >= 4 && trimmed.length <= 50;
};

/**
 * Sanitize filename
 * @param {string} filename - Original filename
 * @returns {string} Sanitized filename
 */
export const sanitizeFilename = filename => {
  return filename
    .replace(/[^a-z0-9.]/gi, '_')
    .toLowerCase()
    .substring(0, 100);
};

export default {
  validateImageFile,
  validateSerialNumber,
  sanitizeFilename,
  VALIDATION_RULES,
};
