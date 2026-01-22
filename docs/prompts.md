# Prompt Engineering & Customization

You can customize how Involvex Smart Autocomplete interacts with LLMs to better suit your coding style and project needs.

## System Prompts

You can override the default system prompt in settings.

**Setting**: `involvex.prompts.system`

**Default**:

```text
You are an expert coding assistant. Provide high-quality, efficient code completions based on the provided context. Do not include markdown formatting or explanations, just the code.
```

## Prompt Templates

The extension uses templates to structure the context sent to the model. You can define custom templates using placeholders.

**Placeholders**:

- `{active_file_content}`: Content of the currently open file.
- `{cursor_position}`: Current line and character.
- `{preceding_text}`: Text before the cursor.
- `{following_text}`: Text after the cursor.
- `{recent_clipboard}`: Recent clipboard content (if enabled).

**Example Template**:

```json
"involvex.prompts.completionTemplate": "Complete the following code in {language}:\n\n{preceding_text}<CURSOR>{following_text}"
```

## Language-Specific Prompts

You can define overrides for specific languages in your `settings.json`:

```json
"[python]": {
    "involvex.prompts.system": "You are a Python expert. Follow PEP 8 standards strictly."
}
```
