import {
  IProvider,
  ICompletionContext,
  ICompletionResult,
} from "../api/provider";
import { ConfigManager } from "../services/configManager";
import * as vscode from "vscode";
import OpenAI from "openai";

export class OpenRouterProvider implements IProvider {
  id = "openrouter";
  name = "OpenRouter";
  private openai: OpenAI | undefined;
  private context: vscode.ExtensionContext;

  constructor(context: vscode.ExtensionContext) {
    this.context = context;
  }

  async getApiKey(): Promise<string | undefined> {
    const configKey = ConfigManager.openRouterApiKey;
    if (configKey && configKey.trim().length > 0) {
      return configKey;
    }
    return await this.context.secrets.get("involvex.openrouter.apiKey");
  }

  async getModel(): Promise<string> {
    return ConfigManager.openRouterModel;
  }

  async generateCompletions(
    context: ICompletionContext,
    token: vscode.CancellationToken,
  ): Promise<ICompletionResult> {
    const apiKey = await this.getApiKey();
    if (!apiKey) {
      vscode.window.showErrorMessage(
        "OpenRouter API Key not found. Please set it via settings or command.",
      );
      throw new Error("API Key missing");
    }

    if (!this.openai) {
      this.openai = new OpenAI({
        apiKey,
        baseURL: "https://openrouter.ai/api/v1",
        defaultHeaders: {
          "HTTP-Referer":
            "https://github.com/involvex/vscode-smart-autocomplete", // Optional, for OpenRouter rankings
          "X-Title": "Involvex Smart Autocomplete",
        },
        dangerouslyAllowBrowser: true,
      });
    }

    const model = await this.getModel();
    const prompt = `Complete the following ${context.languageId} code:\n${context.precedingText}`;

    try {
      const completion = await this.openai.chat.completions.create({
        model: model,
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
      console.error("OpenRouter Completion Error:", error);
      throw error;
    }
  }

  async fetchModels(): Promise<string[]> {
    const apiKey = await this.getApiKey();
    if (!apiKey) {
      return [];
    }

    try {
      // OpenRouter specific endpoint or generic OpenAI models endpoint
      const response = await fetch("https://openrouter.ai/api/v1/models");
      if (!response.ok) {
        throw new Error("Failed to fetch models");
      }

      const data = (await response.json()) as any;
      // OpenRouter returns { data: [ { id: "..." } ... ] }
      return data.data.map((m: any) => m.id);
    } catch (e) {
      console.error("Failed to fetch models from OpenRouter", e);
      return [];
    }
  }

  async validateApiKey(key: string): Promise<boolean> {
    try {
      // We can validation by trying to fetch models with the provided key
      const testOpenai = new OpenAI({
        apiKey: key,
        baseURL: "https://openrouter.ai/api/v1",
        dangerouslyAllowBrowser: true,
        defaultHeaders: { "X-Title": "Involvex Validation" },
      });
      await testOpenai.models.list();
      return true;
    } catch (e) {
      console.warn("API Key validation failed:", e);
      return false;
    }
  }
}
