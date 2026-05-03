# Project Structure Documentation

## Overview

This document describes the organized file structure of the Indian Election Assistant project, designed for optimal maintainability, scalability, and AI code analysis.

## Directory Structure

```
indian-election-assistant/
│
├── src/                          # Source code (new organized structure)
│   ├── core/                     # Core utilities and foundational code
│   │   ├── constants.js          # Application-wide constants
│   │   ├── logger.js             # Centralized logging utility
│   │   └── error-handler.js      # Global error handling
│   │
│   ├── config/                   # Configuration management
│   │   ├── app.config.js         # Application configuration
│   │   ├── security.config.js    # Security settings
│   │   └── gcp.config.js         # Google Cloud Platform config
│   │
│   ├── services/                 # Business logic and external services
│   │   ├── api-client.js         # HTTP client with retry logic
│   │   ├── election.service.js   # Election data service
│   │   ├── voter.service.js      # Voter registration service
│   │   ├── gcp.service.js        # Google Cloud services integration
│   │   └── analytics.service.js  # Analytics and tracking
│   │
│   ├── utils/                    # Utility functions
│   │   ├── validators.js         # Input validation functions
│   │   ├── sanitizers.js         # Data sanitization
│   │   ├── formatters.js         # Data formatting utilities
│   │   ├── storage.js            # LocalStorage/SessionStorage helpers
│   │   └── helpers.js            # General helper functions
│   │
│   ├── components/               # UI components (if using framework)
│   │   ├── search/               # Search component
│   │   ├── quiz/                 # Quiz component
│   │   ├── chat/                 # Chatbot component
│   │   └── map/                  # Map component
│   │
│   ├── models/                   # Data models and types
│   │   ├── election.model.js     # Election data model
│   │   ├── voter.model.js        # Voter data model
│   │   └── booth.model.js        # Polling booth model
│   │
│   └── styles/                   # Organized CSS
│       ├── base/                 # Base styles
│       │   ├── reset.css         # CSS reset
│       │   ├── typography.css    # Typography
│       │   └── variables.css     # CSS variables
│       ├── components/           # Component styles
│       ├── layouts/              # Layout styles
│       └── utilities/            # Utility classes
│
├── js/                           # Legacy JavaScript (maintained for compatibility)
│   ├── config.js                 # Legacy configuration
│   ├── utils.js                  # Legacy utilities
│   ├── security.js               # Security utilities
│   └── google-cloud-services.js  # GCP integration
│
├── tests/                        # Test files
│   ├── unit/                     # Unit tests
│   │   ├── validators.test.js
│   │   ├── formatters.test.js
│   │   └── services.test.js
│   ├── integration/              # Integration tests
│   └── e2e/                      # End-to-end tests
│
├── docs/                         # Documentation
│   ├── CODE_QUALITY_GUIDE.md     # Code quality standards
│   ├── PROJECT_STRUCTURE.md      # This file
│   ├── API_DOCUMENTATION.md      # API documentation
│   ├── SECURITY.md               # Security guidelines
│   └── DEPLOYMENT.md             # Deployment guide
│
├── functions/                    # Cloud Functions
│   ├── index.js                  # Cloud Functions entry point
│   └── package.json              # Functions dependencies
│
├── public/                       # Static assets
│   ├── images/                   # Image assets
│   ├── icons/                    # Icon files
│   └── fonts/                    # Font files
│
├── UI Design/                    # UI design files
│   ├── civic_service_design_system/
│   ├── election_timeline/
│   ├── home_election_assistant/
│   ├── search_election_details/
│   └── step_by_step_guide/
│
├── .husky/                       # Git hooks
├── lib/                          # Third-party libraries
│
├── index.html                    # Main HTML file
├── app.js                        # Main application entry
├── styles.css                    # Main stylesheet
├── sw.js                         # Service Worker
├── manifest.json                 # PWA manifest
├── robots.txt                    # Robots file for AI crawlers
├── sitemap.xml                   # Sitemap for search engines
│
├── .env.example                  # Environment variables template
├── .eslintrc.json                # ESLint configuration
├── .gitignore                    # Git ignore rules
├── .gcloudignore                 # GCloud ignore rules
├── vitest.config.js              # Vitest configuration
├── app.yaml                      # App Engine configuration
├── package.json                  # NPM dependencies
└── README.md                     # Project README
```

## AI Crawler Support

### robots.txt
The [`robots.txt`](../robots.txt) file is configured to allow AI crawlers and search engines to index the entire codebase:
- Allows all major AI bots (GPTBot, ClaudeBot, ChatGPT-User, etc.)
- Permits crawling of source code, documentation, and configuration files
- Blocks only sensitive files (.env, node_modules, .git)
- Includes helpful comments for AI analysis

### sitemap.xml
The [`sitemap.xml`](../sitemap.xml) provides a structured map of all important files:
- Main application files (priority: 1.0)
- Documentation (priority: 0.8-0.9)
- Source code modules (priority: 0.6-0.7)
- Configuration files (priority: 0.5-0.6)
- Includes last modification dates and change frequencies

## Module Organization Principles

### 1. **Core Module** (`src/core/`)
Contains foundational utilities used across the entire application:
- **constants.js**: All application constants (API endpoints, error codes, validation patterns)
- **logger.js**: Centralized logging with different severity levels
- **error-handler.js**: Global error handling and reporting

### 2. **Configuration Module** (`src/config/`)
Centralized configuration management:
- **app.config.js**: General application settings
- **security.config.js**: Security-related configuration (CSP, CORS, rate limiting)
- **gcp.config.js**: Google Cloud Platform specific configuration

### 3. **Services Module** (`src/services/`)
Business logic and external service integrations:
- **api-client.js**: Reusable HTTP client with retry logic and error handling
- **election.service.js**: Election data retrieval and processing
- **voter.service.js**: Voter registration and verification
- **gcp.service.js**: Google Cloud services (BigQuery, Cloud Functions, Storage)
- **analytics.service.js**: User analytics and event tracking

### 4. **Utils Module** (`src/utils/`)
Pure utility functions with no side effects:
- **validators.js**: Input validation (EPIC, mobile, PIN code, email)
- **sanitizers.js**: Data sanitization to prevent XSS and injection attacks
- **formatters.js**: Data formatting (dates, numbers, phone numbers)
- **storage.js**: LocalStorage/SessionStorage wrapper with error handling
- **helpers.js**: General helper functions (debounce, throttle, etc.)

### 5. **Models Module** (`src/models/`)
Data models and type definitions:
- Define data structures
- Validation logic
- Data transformation methods

### 6. **Components Module** (`src/components/`)
UI components (if using a framework):
- Self-contained, reusable components
- Component-specific logic and styles
- Clear component interfaces

## File Naming Conventions

### JavaScript Files
- **Services**: `*.service.js` (e.g., `election.service.js`)
- **Utilities**: `*.js` (e.g., `validators.js`)
- **Models**: `*.model.js` (e.g., `voter.model.js`)
- **Tests**: `*.test.js` or `*.spec.js`
- **Configuration**: `*.config.js`

### CSS Files
- **Base styles**: lowercase (e.g., `reset.css`, `typography.css`)
- **Component styles**: match component name (e.g., `search-component.css`)
- **Utilities**: `utilities.css` or `helpers.css`

### Documentation
- **Markdown files**: UPPERCASE with underscores (e.g., `CODE_QUALITY_GUIDE.md`)

## Import/Export Patterns

### Named Exports (Preferred)
```javascript
// validators.js
export function validateEPIC(epic) { /* ... */ }
export function validateMobile(mobile) { /* ... */ }

// Usage
import { validateEPIC, validateMobile } from './utils/validators.js';
```

### Default Exports (For Classes/Main Exports)
```javascript
// logger.js
export default class Logger { /* ... */ }

// Usage
import Logger from './core/logger.js';
```

### Mixed Exports
```javascript
// api-client.js
export class APIClient { /* ... */ }
export function createAPIClient(config) { /* ... */ }
export default APIClient;
```

## Module Dependencies

### Dependency Flow
```
Core (constants, logger)
  ↓
Utils (validators, formatters)
  ↓
Services (api-client, election.service)
  ↓
Components (UI components)
  ↓
Application (app.js)
```

**Rules:**
- Core modules should have NO dependencies on other modules
- Utils can depend on Core only
- Services can depend on Core and Utils
- Components can depend on Core, Utils, and Services
- Avoid circular dependencies

## Migration Strategy

### Phase 1: Core Infrastructure (Completed)
- ✅ Create `src/core/` with constants and logger
- ✅ Create `src/services/` with API client
- ✅ Create documentation structure
- ✅ Add robots.txt and sitemap.xml for AI crawlers

### Phase 2: Service Layer (In Progress)
- Migrate Google Cloud services to `src/services/gcp.service.js`
- Create election and voter services
- Implement analytics service

### Phase 3: Utilities Refactoring
- Split `js/utils.js` into focused modules
- Move validators to `src/utils/validators.js`
- Move formatters to `src/utils/formatters.js`

### Phase 4: Configuration Consolidation
- Merge configuration files into `src/config/`
- Environment-specific configurations
- Feature flags management

### Phase 5: Component Extraction
- Extract UI components from `app.js`
- Create reusable component library
- Implement component testing

### Phase 6: Legacy Cleanup
- Remove or refactor legacy `js/` files
- Update all imports to new structure
- Remove deprecated code

## Benefits of This Structure

### 1. **Maintainability**
- Clear separation of concerns
- Easy to locate and modify code
- Reduced cognitive load

### 2. **Scalability**
- Easy to add new features
- Modular architecture supports growth
- Clear extension points

### 3. **Testability**
- Isolated modules are easier to test
- Clear dependencies make mocking simple
- Test files mirror source structure

### 4. **AI Code Analysis**
- Organized structure helps AI understand codebase
- Clear module boundaries improve suggestions
- Consistent patterns aid in code generation
- robots.txt allows full codebase crawling
- sitemap.xml provides structured navigation

### 5. **Team Collaboration**
- Clear ownership of modules
- Reduced merge conflicts
- Easier code reviews

### 6. **Performance**
- Tree-shaking friendly
- Lazy loading opportunities
- Optimized bundle sizes

## Best Practices

1. **One Module, One Purpose**: Each file should have a single, clear responsibility
2. **Shallow Nesting**: Avoid deep directory nesting (max 3-4 levels)
3. **Consistent Naming**: Follow naming conventions strictly
4. **Documentation**: Every module should have a header comment explaining its purpose
5. **Exports**: Be explicit about what you export
6. **Dependencies**: Keep dependencies minimal and explicit

## Questions?

For questions about project structure:
1. Review this documentation
2. Check `CODE_QUALITY_GUIDE.md`
3. Examine existing modules in `src/`
4. Ask in team discussions

---

**Last Updated**: May 2026  
**Version**: 2.0.0