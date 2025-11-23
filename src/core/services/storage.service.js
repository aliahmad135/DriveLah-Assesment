/**
 * Local Storage Service
 * Centralized storage operations with error handling
 */

class StorageService {
  /**
   * Save data to localStorage
   * @param {string} key - Storage key
   * @param {any} data - Data to store
   * @returns {boolean} Success status
   */
  static save(key, data) {
    try {
      const serialized = JSON.stringify(data);
      localStorage.setItem(key, serialized);
      return true;
    } catch (err) {
      console.error(`[Storage] Save failed for key "${key}":`, err.message);
      return false;
    }
  }

  /**
   * Load data from localStorage
   * @param {string} key - Storage key
   * @param {any} defaultValue - Fallback value
   * @returns {any} Stored data or default
   */
  static load(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (err) {
      console.error(`[Storage] Load failed for key "${key}":`, err.message);
      return defaultValue;
    }
  }

  /**
   * Remove item from storage
   * @param {string} key - Storage key
   */
  static remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (err) {
      console.error(`[Storage] Remove failed for key "${key}":`, err.message);
    }
  }

  /**
   * Clear all storage
   */
  static clearAll() {
    try {
      localStorage.clear();
    } catch (err) {
      console.error('[Storage] Clear failed:', err.message);
    }
  }

  /**
   * Check if key exists
   * @param {string} key - Storage key
   * @returns {boolean}
   */
  static exists(key) {
    return localStorage.getItem(key) !== null;
  }
}

export default StorageService;
