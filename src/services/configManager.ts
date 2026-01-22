import * as vscode from "vscode";

export class ConfigManager {
  static get enabled(): boolean {
    return vscode.workspace.getConfiguration("involvex").get("enabled", true);
  }

  static get provider(): string {
    return vscode.workspace
      .getConfiguration("involvex")
      .get("provider", "openai");
  }

  static get systemPrompt(): string {
    return vscode.workspace
      .getConfiguration("involvex")
      .get("prompts.system", "");
  }

  static get geminiModel(): string {
    return vscode.workspace
      .getConfiguration("involvex")
      .get("gemini.model", "gemini-1.5-flash");
  }

  static get openaiApiKey(): string | undefined {
    return vscode.workspace.getConfiguration("involvex").get("openai.apiKey");
  }

  static get anthropicApiKey(): string | undefined {
    return vscode.workspace
      .getConfiguration("involvex")
      .get("anthropic.apiKey");
  }

  static get geminiApiKey(): string | undefined {
    return vscode.workspace.getConfiguration("involvex").get("gemini.apiKey");
  }

  static get ollamaEndpoint(): string {
    return vscode.workspace
      .getConfiguration("involvex")
      .get("ollama.endpoint", "http://localhost:11434");
  }

  static get ollamaModel(): string {
    return vscode.workspace
      .getConfiguration("involvex")
      .get("ollama.model", "codellama");
  }

  static getConfiguration() {
    return vscode.workspace.getConfiguration("involvex");
  }
}
