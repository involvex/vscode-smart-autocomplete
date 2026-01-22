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

  static getConfiguration() {
    return vscode.workspace.getConfiguration("involvex");
  }
}
