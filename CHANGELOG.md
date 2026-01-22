## [0.0.6](https://github.com/involvex/vscode-smart-autocomplete/compare/v0.0.5...v0.0.6) (2026-01-22)

### Documentation

- **changelog:** update changelog with new features and breaking changes ([c676ba3](https://github.com/involvex/vscode-smart-autocomplete/commit/c676ba3299cc89f60752eeb8bee449795ea2767b))

### BREAKING CHANGES

- **changelog:** Extension test suite renamed from "Extension Test Suite" to "Extension Integration Suite" with expanded test coverage

## [0.0.5](https://github.com/involvex/vscode-smart-autocomplete/compare/v0.0.4...v0.0.5) (2026-01-22)

### Documentation

- **changelog:** update changelog with new features and breaking changes ([7dd95f2](https://github.com/involvex/vscode-smart-autocomplete/commit/7dd95f222decbee865a906ace2ca3bb30c4bcf6b))

### Tests

- add provider manager tests and update extension tests ([97d8189](https://github.com/involvex/vscode-smart-autocomplete/commit/97d81895f4472f147bc0b164919744e7dea186d7))

### BREAKING CHANGES

- Extension test suite renamed from "Extension Test Suite" to
  "Extension Integration Suite" with expanded test coverage
- **changelog:** API key validation is now performed before saving

## [0.0.4](https://github.com/involvex/vscode-smart-autocomplete/compare/v0.0.3...v0.0.4) (2026-01-22)

### Features

- **api:** add API key validation for providers ([ef7f82d](https://github.com/involvex/vscode-smart-autocomplete/commit/ef7f82d2b44725c1ac363725ea89a417c3a96402))

### BREAKING CHANGES

- **api:** API key validation is now performed before saving

## [0.0.3](https://github.com/involvex/vscode-smart-autocomplete/compare/v0.0.2...v0.0.3) (2026-01-22)

### Features

- **config:** add OpenRouter provider support and model selection ([e546bdb](https://github.com/involvex/vscode-smart-autocomplete/commit/e546bdbccd5961bb47c90577ec9e6cd7537a0aa6))

## [0.0.2](https://github.com/involvex/vscode-smart-autocomplete/compare/1fa0d4b2a52f6a3d3b262069ec65514be42a62cf...v0.0.2) (2026-01-22)

### Features

- **api:** add anthropic, gemini, and ollama provider integrations ([d613b4c](https://github.com/involvex/vscode-smart-autocomplete/commit/d613b4c6582bcb75b116b21788fd23487f80d337))
- **api:** add openai provider integration and completion system ([76c139c](https://github.com/involvex/vscode-smart-autocomplete/commit/76c139cb915fdbc5ecac5c56a47ad03abb15fce3))
- **api:** implement inline completion service with context generation ([42ae71b](https://github.com/involvex/vscode-smart-autocomplete/commit/42ae71b0a9a29ddee536da9c4a617fba7955107a))
- **api:** refactor completion context generation ([e84a091](https://github.com/involvex/vscode-smart-autocomplete/commit/e84a0915ce71aa4aff1180533fc87a8ab2298f08))
- **config:** add API key and endpoint configuration options ([80faa16](https://github.com/involvex/vscode-smart-autocomplete/commit/80faa162726ea584f1e51fbc897df9dbbc54734e))
- **config:** add gemini model configuration option ([9b25aea](https://github.com/involvex/vscode-smart-autocomplete/commit/9b25aea45fb6aebf8a7250fa6588face9175b8fc))
- initial project setup for involvex-smart-autocomplete ([1fa0d4b](https://github.com/involvex/vscode-smart-autocomplete/commit/1fa0d4b2a52f6a3d3b262069ec65514be42a62cf))

### BREAKING CHANGES

- **api:** The helloWorld command now uses ContextService for completion generation
- **api:** The helloWorld command now tests completion generation instead of showing a simple message
- **api:** The helloWorld command now tests completion generation instead of showing a simple message
