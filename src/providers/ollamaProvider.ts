import {
  IProvider,
  ICompletionContext,
  ICompletionResult,
} from "../api/provider";
import { ConfigManager } from "../services/configManager";
import * as vscode from "vscode";

export class OllamaProvider implements IProvider {
  id = "ollama";
  name = "Ollama";
  private context: vscode.ExtensionContext;

  constructor(context: vscode.ExtensionContext) {
    this.context = context;
  }

  async generateCompletions(
    context: ICompletionContext,
    token: vscode.CancellationToken,
  ): Promise<ICompletionResult> {
    const config = ConfigManager.getConfiguration();
    const endpoint = config.get(
      "involvex.ollama.endpoint",
      "http://localhost:11434",
    );
    const model = config.get("involvex.ollama.model", "codellama");

    const prompt = `Complete the following ${context.languageId} code:\n${context.precedingText}`;

    // Simple non-streaming implementation
    const body = {
      model: model,
      prompt: prompt,
      stream: false,
      system: ConfigManager.systemPrompt,
    };

    try {
      const response = await fetch(`${endpoint}/api/generate`, {
        method: "POST",
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(`Ollama Error: ${response.statusText}`);
      }

      const data = (await response.json()) as any;
      const text = data.response;

      return {
        items: [text],
        provider: this.id,
      };
    } catch (error) {
      console.error("Ollama Completion Error:", error);
      vscode.window.showErrorMessage(`Ollama Connection Failed: ${error}`);
      throw error;
    }
  }
}
