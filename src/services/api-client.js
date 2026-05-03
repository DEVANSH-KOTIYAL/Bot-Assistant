/**
 * API Client Service
 * @module services/api-client
 * @description Centralized HTTP client with error handling and retry logic
 */

'use strict';

import { HTTP_STATUS, ERROR_CODES, TIMING } from '../core/constants.js';
import { createLogger } from '../core/logger.js';

const logger = createLogger('APIClient');

/**
 * API Client Class
 * @class
 */
class APIClient {
  /**
   * Creates an APIClient instance
   * @param {Object} config - Configuration options
   */
  constructor(config = {}) {
    this.baseURL = config.baseURL || '';
    this.timeout = config.timeout || TIMING.LOADING_TIMEOUT;
    this.retryAttempts = config.retryAttempts || 3;
    this.retryDelay = config.retryDelay || 1000;
    this.headers = config.headers || {};
  }

  /**
   * Makes an HTTP request with retry logic
   * @private
   * @param {string} url - Request URL
   * @param {Object} options - Fetch options
   * @param {number} attempt - Current attempt number
   * @returns {Promise<Response>} Fetch response
   */
  async makeRequest(url, options, attempt = 1) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal
      });

      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      clearTimeout(timeoutId);

      if (attempt < this.retryAttempts && this.shouldRetry(error)) {
        logger.warn(`Request failed, retrying (${attempt}/${this.retryAttempts})`, { url, error: error.message });
        await this.delay(this.retryDelay * attempt);
        return this.makeRequest(url, options, attempt + 1);
      }

      throw error;
    }
  }

  /**
   * Determines if request should be retried
   * @private
   * @param {Error} error - Error object
   * @returns {boolean} True if should retry
   */
  shouldRetry(error) {
    return (
      error.name === 'AbortError' ||
      error.name === 'TypeError' ||
      error.message.includes('network') ||
      error.message.includes('fetch')
    );
  }

  /**
   * Delays execution
   * @private
   * @param {number} ms - Milliseconds to delay
   * @returns {Promise<void>}
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Handles API response
   * @private
   * @param {Response} response - Fetch response
   * @returns {Promise<Object>} Parsed response data
   * @throws {Error} If response is not ok
   */
  async handleResponse(response) {
    const contentType = response.headers.get('content-type');
    const isJSON = contentType && contentType.includes('application/json');

    if (!response.ok) {
      const errorBody = isJSON ? await response.json() : await response.text();
      const error = new Error(errorBody.message || response.statusText);
      error.status = response.status;
      error.code = this.getErrorCode(response.status);
      error.body = errorBody;
      throw error;
    }

    return isJSON ? response.json() : response.text();
  }

  /**
   * Maps HTTP status to error code
   * @private
   * @param {number} status - HTTP status code
   * @returns {string} Error code
   */
  getErrorCode(status) {
    switch (status) {
      case HTTP_STATUS.BAD_REQUEST:
        return ERROR_CODES.VALIDATION_ERROR;
      case HTTP_STATUS.UNAUTHORIZED:
      case HTTP_STATUS.FORBIDDEN:
        return ERROR_CODES.AUTHENTICATION_ERROR;
      case HTTP_STATUS.NOT_FOUND:
        return ERROR_CODES.NOT_FOUND;
      case HTTP_STATUS.RATE_LIMIT:
        return ERROR_CODES.RATE_LIMIT_EXCEEDED;
      case HTTP_STATUS.SERVER_ERROR:
      case HTTP_STATUS.SERVICE_UNAVAILABLE:
        return ERROR_CODES.SERVICE_ERROR;
      default:
        return ERROR_CODES.NETWORK_ERROR;
    }
  }

  /**
   * Performs GET request
   * @param {string} endpoint - API endpoint
   * @param {Object} params - Query parameters
   * @param {Object} options - Additional options
   * @returns {Promise<Object>} Response data
   */
  async get(endpoint, params = {}, options = {}) {
    const url = new URL(this.baseURL + endpoint);
    Object.keys(params).forEach(key => {
      if (params[key] !== undefined && params[key] !== null) {
        url.searchParams.append(key, params[key]);
      }
    });

    logger.debug(`GET ${url.toString()}`);

    try {
      const response = await this.makeRequest(url.toString(), {
        method: 'GET',
        headers: {
          ...this.headers,
          ...options.headers
        }
      });

      const data = await this.handleResponse(response);
      logger.debug(`GET ${endpoint} - Success`);
      return data;
    } catch (error) {
      logger.error(`GET ${endpoint} - Failed`, error);
      throw error;
    }
  }

  /**
   * Performs POST request
   * @param {string} endpoint - API endpoint
   * @param {Object} body - Request body
   * @param {Object} options - Additional options
   * @returns {Promise<Object>} Response data
   */
  async post(endpoint, body = {}, options = {}) {
    const url = this.baseURL + endpoint;
    logger.debug(`POST ${url}`);

    try {
      const response = await this.makeRequest(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...this.headers,
          ...options.headers
        },
        body: JSON.stringify(body)
      });

      const data = await this.handleResponse(response);
      logger.debug(`POST ${endpoint} - Success`);
      return data;
    } catch (error) {
      logger.error(`POST ${endpoint} - Failed`, error);
      throw error;
    }
  }

  /**
   * Performs PUT request
   * @param {string} endpoint - API endpoint
   * @param {Object} body - Request body
   * @param {Object} options - Additional options
   * @returns {Promise<Object>} Response data
   */
  async put(endpoint, body = {}, options = {}) {
    const url = this.baseURL + endpoint;
    logger.debug(`PUT ${url}`);

    try {
      const response = await this.makeRequest(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...this.headers,
          ...options.headers
        },
        body: JSON.stringify(body)
      });

      const data = await this.handleResponse(response);
      logger.debug(`PUT ${endpoint} - Success`);
      return data;
    } catch (error) {
      logger.error(`PUT ${endpoint} - Failed`, error);
      throw error;
    }
  }

  /**
   * Performs DELETE request
   * @param {string} endpoint - API endpoint
   * @param {Object} options - Additional options
   * @returns {Promise<Object>} Response data
   */
  async delete(endpoint, options = {}) {
    const url = this.baseURL + endpoint;
    logger.debug(`DELETE ${url}`);

    try {
      const response = await this.makeRequest(url, {
        method: 'DELETE',
        headers: {
          ...this.headers,
          ...options.headers
        }
      });

      const data = await this.handleResponse(response);
      logger.debug(`DELETE ${endpoint} - Success`);
      return data;
    } catch (error) {
      logger.error(`DELETE ${endpoint} - Failed`, error);
      throw error;
    }
  }

  /**
   * Uploads a file
   * @param {string} endpoint - API endpoint
   * @param {FormData} formData - Form data with file
   * @param {Object} options - Additional options
   * @returns {Promise<Object>} Response data
   */
  async upload(endpoint, formData, options = {}) {
    const url = this.baseURL + endpoint;
    logger.debug(`UPLOAD ${url}`);

    try {
      const response = await this.makeRequest(url, {
        method: 'POST',
        headers: {
          ...this.headers,
          ...options.headers
        },
        body: formData
      });

      const data = await this.handleResponse(response);
      logger.debug(`UPLOAD ${endpoint} - Success`);
      return data;
    } catch (error) {
      logger.error(`UPLOAD ${endpoint} - Failed`, error);
      throw error;
    }
  }
}

/**
 * Creates an API client instance
 * @param {Object} config - Configuration options
 * @returns {APIClient} API client instance
 */
export function createAPIClient(config) {
  return new APIClient(config);
}

export default APIClient;
export { APIClient };

// Made with Bob
