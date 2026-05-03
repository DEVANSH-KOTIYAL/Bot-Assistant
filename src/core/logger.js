/**
 * Logging Utility
 * @module core/logger
 * @description Centralized logging with different severity levels
 */

'use strict';

/**
 * Log Levels
 * @enum {string}
 */
const LogLevel = {
  DEBUG: 'DEBUG',
  INFO: 'INFO',
  WARN: 'WARN',
  ERROR: 'ERROR',
  FATAL: 'FATAL'
};

/**
 * Logger Class
 * @class
 */
class Logger {
  /**
   * Creates a Logger instance
   * @param {string} context - Logger context/module name
   */
  constructor(context = 'App') {
    this.context = context;
    this.isProduction = process.env.NODE_ENV === 'production';
    this.logHistory = [];
    this.maxHistorySize = 100;
  }

  /**
   * Formats log message
   * @private
   * @param {string} level - Log level
   * @param {string} message - Log message
   * @param {Object} data - Additional data
   * @returns {Object} Formatted log entry
   */
  formatMessage(level, message, data = {}) {
    return {
      timestamp: new Date().toISOString(),
      level,
      context: this.context,
      message,
      data,
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'N/A',
      url: typeof window !== 'undefined' ? window.location.href : 'N/A'
    };
  }

  /**
   * Adds log to history
   * @private
   * @param {Object} logEntry - Log entry
   */
  addToHistory(logEntry) {
    this.logHistory.push(logEntry);
    if (this.logHistory.length > this.maxHistorySize) {
      this.logHistory.shift();
    }
  }

  /**
   * Sends log to remote service
   * @private
   * @param {Object} logEntry - Log entry
   */
  async sendToRemote(logEntry) {
    if (!this.isProduction) return;

    try {
      await fetch('/api/log-event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(logEntry)
      });
    } catch (error) {
      console.error('Failed to send log to remote:', error);
    }
  }

  /**
   * Debug level logging
   * @param {string} message - Log message
   * @param {Object} data - Additional data
   */
  debug(message, data = {}) {
    if (this.isProduction) return;

    const logEntry = this.formatMessage(LogLevel.DEBUG, message, data);
    console.debug(`[${logEntry.timestamp}] [${this.context}] ${message}`, data);
    this.addToHistory(logEntry);
  }

  /**
   * Info level logging
   * @param {string} message - Log message
   * @param {Object} data - Additional data
   */
  info(message, data = {}) {
    const logEntry = this.formatMessage(LogLevel.INFO, message, data);
    console.info(`[${logEntry.timestamp}] [${this.context}] ${message}`, data);
    this.addToHistory(logEntry);
  }

  /**
   * Warning level logging
   * @param {string} message - Log message
   * @param {Object} data - Additional data
   */
  warn(message, data = {}) {
    const logEntry = this.formatMessage(LogLevel.WARN, message, data);
    console.warn(`[${logEntry.timestamp}] [${this.context}] ${message}`, data);
    this.addToHistory(logEntry);
    this.sendToRemote(logEntry);
  }

  /**
   * Error level logging
   * @param {string} message - Log message
   * @param {Error|Object} error - Error object or data
   */
  error(message, error = {}) {
    const errorData = error instanceof Error ? {
      name: error.name,
      message: error.message,
      stack: error.stack
    } : error;

    const logEntry = this.formatMessage(LogLevel.ERROR, message, errorData);
    console.error(`[${logEntry.timestamp}] [${this.context}] ${message}`, errorData);
    this.addToHistory(logEntry);
    this.sendToRemote(logEntry);
  }

  /**
   * Fatal level logging
   * @param {string} message - Log message
   * @param {Error|Object} error - Error object or data
   */
  fatal(message, error = {}) {
    const errorData = error instanceof Error ? {
      name: error.name,
      message: error.message,
      stack: error.stack
    } : error;

    const logEntry = this.formatMessage(LogLevel.FATAL, message, errorData);
    console.error(`[${logEntry.timestamp}] [FATAL] [${this.context}] ${message}`, errorData);
    this.addToHistory(logEntry);
    this.sendToRemote(logEntry);
  }

  /**
   * Gets log history
   * @returns {Array<Object>} Log history
   */
  getHistory() {
    return [...this.logHistory];
  }

  /**
   * Clears log history
   */
  clearHistory() {
    this.logHistory = [];
  }

  /**
   * Exports logs as JSON
   * @returns {string} JSON string of logs
   */
  exportLogs() {
    return JSON.stringify(this.logHistory, null, 2);
  }
}

/**
 * Creates a logger instance for a specific context
 * @param {string} context - Logger context
 * @returns {Logger} Logger instance
 */
export function createLogger(context) {
  return new Logger(context);
}

export const logger = new Logger('App');

export default logger;
export { Logger, LogLevel };

// Made with Bob
