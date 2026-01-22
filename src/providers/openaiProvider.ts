import {
  IProvider,
  ICompletionContext,
  ICompletionResult,
} from "../api/provider";
import { ConfigManager } from "../services/configManager";
import * as vscode from "vscode";
import OpenAI from "openai";

export class OpenAIProvider implements IProvider {
  id = "openai";
  name = "OpenAI";
  private openai: OpenAI | undefined;
  private context: vscode.ExtensionContext;

  constructor(context: vscode.ExtensionContext) {
    this.context = context;
  }

  async getApiKey(): Promise<string | undefined> {
    const configKey = ConfigManager.openaiApiKey;
    if (configKey && configKey.trim().length > 0) {
      return configKey;
    }
    return await this.context.secrets.get("involvex.openai.apiKey");
  }

  async generateCompletions(
    context: ICompletionContext,
    token: vscode.CancellationToken,
  ): Promise<ICompletionResult> {
    const apiKey = await this.getApiKey();
    if (!apiKey) {
      vscode.window.showErrorMessage(
        'OpenAI API Key not found. Please set it using the command "Smart Autocomplete: Set API Key".',
      );
      throw new Error("API Key missing");
    }

    if (!this.openai) {
      this.openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true }); // VSCode extension might be web-enabled later, but for node it's fine.
    }

    // TODO: Use better prompting
    const prompt = `Complete the following ${context.languageId} code:\n${context.precedingText}`;

    try {
      const completion = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo", // Make configurable
        messages: [
          { role: "system", content: ConfigManager.systemPrompt },
          { role: "user", content: prompt },
        ],
        stream: false,
      });

      const text = completion.choices[0]?.message?.content || "";
      return {
        items: [text],
        provider: this.id,
      };
    } catch (error) {
      console.error("OpenAI Completion Error:", error);
      throw error;
    }
  }
}
