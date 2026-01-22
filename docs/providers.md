# Provider Configuration

Involvex Smart Autocomplete supports multiple AI providers. You can configure them in your user or workspace settings.

## Supported Providers

- **OpenAI** (GPT-4o, GPT-3.5-Turbo)
- **Anthropic** (Claude 3.5 Sonnet, Claude 3 Opus)
- **Gemini** (Gemini 1.5 Pro, Gemini 1.5 Flash)
- **Ollama / Local** (Llama 3, Mistral, CodeLlama)

## Configuration Steps

### OpenAI

1. Get your API key from [platform.openai.com](https://platform.openai.com).
2. Open VS Code Settings.
3. Set `involvex.provider` to `openai`.
4. Enter your API Key:
   - Use the command palette (`Ctrl+Shift+P`) -> `Smart Autocomplete: Set API Key` -> Select `OpenAI`.
5. (Optional) Set `involvex.openai.model` to your preferred model (default: `gpt-3.5-turbo`).

### Anthropic

1. Get your API key from console.anthropic.com.
2. Set `involvex.provider` to `anthropic`.
3. Enter your API Key via command palette.
4. (Optional) Set `involvex.anthropic.model` (default: `claude-3-sonnet-20240229`).

### Gemini

1. Get your API key from [aistudio.google.com](https://aistudio.google.com/).
2. Set `involvex.provider` to `gemini`.
3. Enter your API Key via command palette.
4. (Optional) Set `involvex.gemini.model` (default: `gemini-1.5-flash`).

### Local / Ollama

Local models offer privacy and offline capability. We recommend [Ollama](https://ollama.com).

1. Install and run Ollama.
2. Pull a coding model:
   ```bash
   ollama pull codeqwen
   ```
3. Set `involvex.provider` to `ollama`.
4. Configure the endpoint:
   - `involvex.ollama.endpoint`: `http://localhost:11434` (default)
5. Set the model name:
   - `involvex.ollama.model`: `codeqwen`

## Fallback Configuration

You can configure a fallback provider in case the primary one fails (e.g., rate limits).

```json
"involvex.fallbackProvider": "ollama",
"involvex.fallbackEnabled": true
```
