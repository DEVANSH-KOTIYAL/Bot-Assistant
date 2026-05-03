/**
 * Application Constants
 * @module core/constants
 * @description Centralized constants for the Election Assistant application
 */

'use strict';

/**
 * Election Commission Configuration
 * @constant {Object}
 */
export const ELECTION_COMMISSION = {
  HELPLINE: '1950',
  WEBSITE: 'https://eci.gov.in',
  NVSP_PORTAL: 'https://nvsp.in',
  LOK_SABHA_SEATS: 543,
  LOK_SABHA_TERM_YEARS: 5,
  MIN_VOTING_AGE: 18
};

/**
 * Application Metadata
 * @constant {Object}
 */
export const APP_METADATA = {
  NAME: 'Indian Election Assistant',
  VERSION: '2.0.0',
  DESCRIPTION: 'Comprehensive guide to Indian elections with voter registration, polling information, and civic education',
  AUTHOR: 'Indian Election Assistant Team',
  LICENSE: 'MIT'
};

/**
 * Default Application Settings
 * @constant {Object}
 */
export const DEFAULT_SETTINGS = {
  LOCATION: 'New Delhi',
  MAP_ZOOM: 16,
  QUIZ_TOTAL_QUESTIONS: 10,
  LANGUAGE: 'en',
  THEME: 'light'
};

/**
 * UI Timing Constants
 * @constant {Object}
 */
export const TIMING = {
  DEBOUNCE_DELAY: 300,
  THROTTLE_DELAY: 300,
  TOAST_DURATION: 3000,
  ANIMATION_DURATION: 300,
  LOADING_TIMEOUT: 30000
};

/**
 * Storage Keys
 * @constant {Object}
 */
export const STORAGE_KEYS = {
  USER_PREFERENCES: 'election_assistant_preferences',
  CACHE_VERSION: 'election_assistant_cache_v1',
  LAST_SEARCH: 'election_assistant_last_search',
  QUIZ_PROGRESS: 'election_assistant_quiz_progress',
  CHAT_HISTORY: 'election_assistant_chat_history'
};

/**
 * API Endpoints
 * @constant {Object}
 */
export const API_ENDPOINTS = {
  VERIFY_VOTER: '/api/verify-voter',
  SEARCH_BOOTH: '/api/search-booth',
  ELECTION_DATES: '/api/election-dates',
  CHATBOT: '/api/chatbot',
  LOG_EVENT: '/api/log-event'
};

/**
 * HTTP Status Codes
 * @constant {Object}
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  RATE_LIMIT: 429,
  SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503
};

/**
 * Error Codes
 * @constant {Object}
 */
export const ERROR_CODES = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  SERVICE_ERROR: 'SERVICE_ERROR',
  AUTHENTICATION_ERROR: 'AUTH_ERROR',
  NOT_FOUND: 'NOT_FOUND'
};

/**
 * Validation Patterns
 * @constant {Object}
 */
export const VALIDATION_PATTERNS = {
  EPIC_NUMBER: /^[A-Z]{3}[0-9]{7}$/i,
  MOBILE_NUMBER: /^[6-9]\d{9}$/,
  PIN_CODE: /^[1-9]\d{5}$/,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  ALPHANUMERIC: /^[a-zA-Z0-9\s,.-]+$/
};

/**
 * File Upload Constraints
 * @constant {Object}
 */
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
  ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.gif', '.pdf']
};

/**
 * Cache Configuration
 * @constant {Object}
 */
export const CACHE_CONFIG = {
  VERSION: 'v1',
  DURATION: 3600000, // 1 hour
  MAX_SIZE: 50 * 1024 * 1024, // 50MB
  MAX_ITEMS: 100
};

/**
 * Accessibility Settings
 * @constant {Object}
 */
export const ACCESSIBILITY = {
  MIN_CONTRAST_RATIO: 4.5,
  MIN_TOUCH_TARGET: 44, // pixels
  FOCUS_VISIBLE_OUTLINE: '2px solid #0066cc',
  SKIP_LINK_TEXT: 'Skip to main content'
};

export default {
  ELECTION_COMMISSION,
  APP_METADATA,
  DEFAULT_SETTINGS,
  TIMING,
  STORAGE_KEYS,
  API_ENDPOINTS,
  HTTP_STATUS,
  ERROR_CODES,
  VALIDATION_PATTERNS,
  FILE_UPLOAD,
  CACHE_CONFIG,
  ACCESSIBILITY
};

// Made with Bob
