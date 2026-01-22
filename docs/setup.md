# Setup Guide

## Prerequisites

- **VS Code**: Version 1.85.0 or higher.
- **Node.js**: Version 18.x or higher (if building from source).
- **Bun**: Latest version recommended for development.

## Installation

### From Marketplace

1. Open VS Code extensions sidebar (Ctrl+Shift+X).
2. Search for "Involvex Smart Autocomplete".
3. Click **Install**.

### From Source

1. Clone the repository:
   ```bash
   git clone https://github.com/involvex/vscode-smart-autocomplete.git
   ```
2. Navigate to the directory:
   ```bash
   cd involvex-smart-autocomplete
   ```
3. Install dependencies:
   ```bash
   bun install
   ```
4. Package the extension:
   ```bash
   bun run package
   ```
5. Install the generated `.vsix` file.

## Initial Configuration

After installation, you can configure the extension via VS Code Settings.

1. Open Settings (`Ctrl+,`).
2. Search for `Involvex Smart Autocomplete`.
3. Set `involvex.enabled` to `true`.
4. Choose your default provider under `involvex.provider`.

## Troubleshooting

If completions are not appearing:

- Check the output channel: **View > Output > Involvex Smart Autocomplete**.
- Ensure your API keys are set correctly in `involvex.secrets` (handled securely).
- Verify you have internet access (for cloud providers) or that your local server is running.
