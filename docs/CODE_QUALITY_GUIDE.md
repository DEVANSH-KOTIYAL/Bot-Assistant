# Code Quality Guide

## Overview

This document outlines the code quality standards and best practices for the Indian Election Assistant project. Following these guidelines ensures maintainability, security, and optimal performance.

## Project Structure

```
indian-election-assistant/
├── src/
│   ├── core/              # Core utilities and constants
│   │   ├── constants.js   # Application constants
│   │   └── logger.js      # Logging utility
│   ├── services/          # Service layer
│   │   ├── api-client.js  # HTTP client
│   │   └── ...
│   ├── utils/             # Utility functions
│   ├── components/        # UI components
│   └── config/            # Configuration files
├── js/                    # Legacy JavaScript (to be migrated)
├── tests/                 # Test files
├── docs/                  # Documentation
└── public/                # Static assets
```

## Code Quality Standards

### 1. **Modularization**

- **Single Responsibility**: Each module should have one clear purpose
- **Separation of Concerns**: Keep business logic, UI, and data access separate
- **DRY Principle**: Don't Repeat Yourself - extract common functionality

**Example:**
```javascript
// ✅ Good - Single responsibility
export class UserValidator {
  validateEmail(email) { /* ... */ }
  validatePhone(phone) { /* ... */ }
}

// ❌ Bad - Multiple responsibilities
export class UserManager {
  validateEmail(email) { /* ... */ }
  saveToDatabase(user) { /* ... */ }
  sendEmail(user) { /* ... */ }
}
```

### 2. **Documentation**

- Use JSDoc comments for all public functions and classes
- Include parameter types, return types, and examples
- Document complex algorithms and business logic

**Example:**
```javascript
/**
 * Validates Indian EPIC number format
 * @param {string} epicNumber - EPIC number to validate
 * @returns {boolean} True if valid
 * @example
 * validateEPIC('ABC1234567') // Returns: true
 * validateEPIC('123ABC') // Returns: false
 */
export function validateEPIC(epicNumber) {
  const pattern = /^[A-Z]{3}[0-9]{7}$/i;
  return pattern.test(epicNumber);
}
```

### 3. **Error Handling**

- Always handle errors gracefully
- Use try-catch blocks for async operations
- Log errors with appropriate context
- Never expose sensitive information in error messages

**Example:**
```javascript
// ✅ Good
async function fetchUserData(userId) {
  try {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  } catch (error) {
    logger.error('Failed to fetch user data', { userId, error });
    throw new Error('Unable to retrieve user information');
  }
}

// ❌ Bad
async function fetchUserData(userId) {
  const response = await api.get(`/users/${userId}`);
  return response.data; // No error handling
}
```

### 4. **Security Best Practices**

#### Input Validation
- Validate all user inputs
- Sanitize data before processing
- Use whitelist approach for validation

```javascript
import { sanitizeInput, validateAgainstSQLInjection } from './utils.js';

function processUserInput(input) {
  // Validate
  if (!validateAgainstSQLInjection(input)) {
    throw new Error('Invalid input detected');
  }
  
  // Sanitize
  const clean = sanitizeInput(input);
  return clean;
}
```

#### Authentication & Authorization
- Never store sensitive data in localStorage
- Use secure cookies with HttpOnly and Secure flags
- Implement CSRF protection

#### API Security
- Rate limiting on all endpoints
- Input validation on server side
- Use HTTPS only in production

### 5. **Performance Optimization**

#### Debouncing & Throttling
```javascript
import { debounce, throttle } from './utils.js';

// Debounce search input
const debouncedSearch = debounce(searchFunction, 300);

// Throttle scroll events
const throttledScroll = throttle(handleScroll, 100);
```

#### Lazy Loading
```javascript
// Lazy load images
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      observer.unobserve(img);
    }
  });
});
```

#### Caching
```javascript
// Cache API responses
const cache = new Map();

async function fetchWithCache(url) {
  if (cache.has(url)) {
    return cache.get(url);
  }
  
  const data = await fetch(url).then(r => r.json());
  cache.set(url, data);
  return data;
}
```

### 6. **Testing**

- Write unit tests for all utility functions
- Test edge cases and error conditions
- Aim for >80% code coverage

**Example:**
```javascript
import { describe, it, expect } from 'vitest';
import { validateEPIC } from './validators.js';

describe('validateEPIC', () => {
  it('should validate correct EPIC format', () => {
    expect(validateEPIC('ABC1234567')).toBe(true);
  });

  it('should reject invalid format', () => {
    expect(validateEPIC('123ABC')).toBe(false);
    expect(validateEPIC('ABCD123456')).toBe(false);
  });

  it('should handle null/undefined', () => {
    expect(validateEPIC(null)).toBe(false);
    expect(validateEPIC(undefined)).toBe(false);
  });
});
```

### 7. **Accessibility**

- Use semantic HTML
- Provide ARIA labels
- Ensure keyboard navigation
- Maintain color contrast ratios (WCAG AA: 4.5:1)

```html
<!-- ✅ Good -->
<button 
  aria-label="Search for polling booth"
  class="search-btn"
  tabindex="0">
  <span class="material-icons">search</span>
</button>

<!-- ❌ Bad -->
<div onclick="search()">
  <span>🔍</span>
</div>
```

### 8. **Code Style**

#### Naming Conventions
- **Variables/Functions**: camelCase (`getUserData`, `isValid`)
- **Classes**: PascalCase (`UserValidator`, `APIClient`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_RETRIES`, `API_URL`)
- **Private methods**: prefix with underscore (`_validateInput`)

#### File Organization
```javascript
// 1. Imports
import { logger } from './core/logger.js';
import { API_ENDPOINTS } from './core/constants.js';

// 2. Constants
const MAX_ATTEMPTS = 3;

// 3. Helper functions
function formatDate(date) { /* ... */ }

// 4. Main class/function
export class DataService {
  // ...
}

// 5. Exports
export default DataService;
```

### 9. **Git Commit Messages**

Follow conventional commits:
```
feat: add voter registration validation
fix: resolve polling booth search issue
docs: update API documentation
refactor: improve error handling in auth service
test: add unit tests for validators
perf: optimize image loading
security: implement rate limiting
```

### 10. **Code Review Checklist**

Before submitting code:
- [ ] All functions have JSDoc comments
- [ ] Error handling is implemented
- [ ] Input validation is present
- [ ] Tests are written and passing
- [ ] No console.log statements (use logger)
- [ ] No hardcoded values (use constants)
- [ ] Security best practices followed
- [ ] Accessibility requirements met
- [ ] Performance optimizations applied
- [ ] Code follows style guide

## Continuous Improvement

### Metrics to Track
- Code coverage (target: >80%)
- Lighthouse scores (target: >90)
- Bundle size (target: <500KB)
- Load time (target: <3s)
- Accessibility score (target: 100)

### Tools
- **Linting**: ESLint with recommended rules
- **Formatting**: Prettier
- **Testing**: Vitest
- **Coverage**: Vitest coverage
- **Security**: npm audit, Snyk
- **Performance**: Lighthouse CI

## Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [OWASP Security](https://owasp.org/)
- [Google JavaScript Style Guide](https://google.github.io/styleguide/jsguide.html)

## Questions?

For questions or suggestions, please:
1. Check existing documentation
2. Review code examples in `/src`
3. Ask in team discussions
4. Create an issue on GitHub

---

**Last Updated**: May 2026  
**Version**: 2.0.0