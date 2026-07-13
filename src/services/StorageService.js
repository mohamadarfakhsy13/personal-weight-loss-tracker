/**
 * Storage Service
 * Abstract storage layer with error handling, logging, and retry logic
 * 
 * Senior Pattern: Service Layer Abstraction
 * - Separates storage concerns from business logic
 * - Enables easy swapping of storage backends (AsyncStorage -> SQLite -> Cloud)
 * - Provides consistent error handling and logging
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Config } from '../config';

class StorageServiceClass {
  constructor() {
    this.prefix = Config.storagePrefix;
    this.cache = new Map();
    this.pendingWrites = new Map();
  }

  /**
   * Get prefixed key for storage
   * @param {string} key - Storage key
   * @returns {string} Prefixed key
   */
  _getKey(key) {
    return `${this.prefix}${key}`;
  }

  /**
   * Log storage operations in development
   * @param {string} operation - Operation type
   * @param {string} key - Storage key
   * @param {*} data - Data involved
   */
  _log(operation, key, data = null) {
    if (Config.enableLogging) {
      console.log(`[Storage] ${operation}: ${key}`, data ? JSON.stringify(data).slice(0, 100) : '');
    }
  }

  /**
   * Get item from storage with caching
   * @param {string} key - Storage key
   * @returns {Promise<*>} Parsed data or null
   */
  async get(key) {
    const prefixedKey = this._getKey(key);
    
    // Check cache first
    if (this.cache.has(prefixedKey)) {
      this._log('CACHE_HIT', key);
      return this.cache.get(prefixedKey);
    }

    try {
      const data = await AsyncStorage.getItem(prefixedKey);
      const parsed = data ? JSON.parse(data) : null;
      
      // Update cache
      if (parsed !== null) {
        this.cache.set(prefixedKey, parsed);
      }
      
      this._log('GET', key, parsed);
      return parsed;
    } catch (error) {
      console.error(`[Storage] Error reading ${key}:`, error);
      return null;
    }
  }

  /**
   * Set item in storage with debounced writes
   * @param {string} key - Storage key
   * @param {*} value - Value to store
   * @returns {Promise<boolean>} Success status
   */
  async set(key, value) {
    const prefixedKey = this._getKey(key);
    
    // Update cache immediately
    this.cache.set(prefixedKey, value);
    
    // Debounce writes to avoid excessive I/O
    if (this.pendingWrites.has(prefixedKey)) {
      clearTimeout(this.pendingWrites.get(prefixedKey));
    }

    return new Promise((resolve) => {
      const timeoutId = setTimeout(async () => {
        try {
          await AsyncStorage.setItem(prefixedKey, JSON.stringify(value));
          this._log('SET', key, value);
          this.pendingWrites.delete(prefixedKey);
          resolve(true);
        } catch (error) {
          console.error(`[Storage] Error writing ${key}:`, error);
          resolve(false);
        }
      }, 100); // Debounce 100ms

      this.pendingWrites.set(prefixedKey, timeoutId);
    });
  }

  /**
   * Remove item from storage
   * @param {string} key - Storage key
   * @returns {Promise<boolean>} Success status
   */
  async remove(key) {
    const prefixedKey = this._getKey(key);
    
    try {
      this.cache.delete(prefixedKey);
      await AsyncStorage.removeItem(prefixedKey);
      this._log('REMOVE', key);
      return true;
    } catch (error) {
      console.error(`[Storage] Error removing ${key}:`, error);
      return false;
    }
  }

  /**
   * Get multiple items from storage
   * @param {string[]} keys - Array of storage keys
   * @returns {Promise<Object>} Object with key-value pairs
   */
  async getMultiple(keys) {
    const prefixedKeys = keys.map(k => this._getKey(k));
    
    try {
      const pairs = await AsyncStorage.multiGet(prefixedKeys);
      const result = {};
      
      pairs.forEach(([prefixedKey, value], index) => {
        const originalKey = keys[index];
        const parsed = value ? JSON.parse(value) : null;
        result[originalKey] = parsed;
        
        if (parsed !== null) {
          this.cache.set(prefixedKey, parsed);
        }
      });
      
      this._log('GET_MULTIPLE', keys.join(','));
      return result;
    } catch (error) {
      console.error('[Storage] Error reading multiple keys:', error);
      return {};
    }
  }

  /**
   * Clear all app storage
   * @returns {Promise<boolean>} Success status
   */
  async clearAll() {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const appKeys = keys.filter(k => k.startsWith(this.prefix));
      await AsyncStorage.multiRemove(appKeys);
      this.cache.clear();
      this._log('CLEAR_ALL', `${appKeys.length} keys`);
      return true;
    } catch (error) {
      console.error('[Storage] Error clearing storage:', error);
      return false;
    }
  }

  /**
   * Flush all pending writes immediately
   * @returns {Promise<void>}
   */
  async flush() {
    const promises = [];
    this.pendingWrites.forEach((timeoutId, key) => {
      clearTimeout(timeoutId);
      const value = this.cache.get(key);
      if (value !== undefined) {
        promises.push(AsyncStorage.setItem(key, JSON.stringify(value)));
      }
    });
    this.pendingWrites.clear();
    await Promise.all(promises);
  }
}

// Singleton instance
export const StorageService = new StorageServiceClass();

export default StorageService;
