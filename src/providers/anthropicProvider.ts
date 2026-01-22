import {
  IProvider,
  ICompletionContext,
  ICompletionResult,
} from "../api/provider";
import { ConfigManager } from "../services/configManager";
import Anthropic from "@anthropic-ai/sdk";
import * as vscode from "vscode";

export class AnthropicProvider implements IProvider {
  id = "anthropic";
  name = "Anthropic";
  private anthropic: Anthropic | undefined;
  private context: vscode.ExtensionContext;

  constructor(context: vscode.ExtensionContext) {
    this.context = context;
  }

  async getApiKey(): Promise<string | undefined> {
    return await this.context.secrets.get("involvex.anthropic.apiKey");
  }

  async generateCompletions(
    context: ICompletionContext,
    token: vscode.CancellationToken,
  ): Promise<ICompletionResult> {
    const apiKey = await this.getApiKey();
    if (!apiKey) {
      vscode.window.showErrorMessage(
        'Anthropic API Key not found. Please set it using the command "Smart Autocomplete: Set API Key".',
      );
      throw new Error("API Key missing");
    }

    if (!this.anthropic) {
      this.anthropic = new Anthropic({ apiKey });
    }

    const prompt = `Complete the following ${context.languageId} code:\n${context.precedingText}`;

    try {
      const message = await this.anthropic.messages.create({
        model: "claude-3-sonnet-20240229",
        max_tokens: 1024,
        system: ConfigManager.systemPrompt,
        messages: [{ role: "user", content: prompt }],
      });

      // Handle content blocks - finding the first text block
      const textBlock = message.content.find(block => block.type === "text");
      const text = textBlock?.text || "";

      return {
        items: [text],
        provider: this.id,
      };
    } catch (error) {
      console.error("Anthropic Completion Error:", error);
      throw error;
    }
  }
}
