import {
  IProvider,
  ICompletionContext,
  ICompletionResult,
} from "../api/provider";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { ConfigManager } from "../services/configManager";
import * as vscode from "vscode";

export class GeminiProvider implements IProvider {
  id = "gemini";
  name = "Gemini";
  private genAI: GoogleGenerativeAI | undefined;
  private context: vscode.ExtensionContext;

  constructor(context: vscode.ExtensionContext) {
    this.context = context;
  }

  async getApiKey(): Promise<string | undefined> {
    const configKey = ConfigManager.geminiApiKey;
    if (configKey && configKey.trim().length > 0) {
      return configKey;
    }
    return await this.context.secrets.get("involvex.gemini.apiKey");
  }

  async generateCompletions(
    context: ICompletionContext,
    token: vscode.CancellationToken,
  ): Promise<ICompletionResult> {
    const apiKey = await this.getApiKey();
    if (!apiKey) {
      vscode.window.showErrorMessage(
        'Gemini API Key not found. Please set it using the command "Smart Autocomplete: Set API Key".',
      );
      throw new Error("API Key missing");
    }

    if (!this.genAI) {
      this.genAI = new GoogleGenerativeAI(apiKey);
    }

    // TODO: Improve prompt engineering for Gemini
    const systemInstruction = ConfigManager.systemPrompt;
    const modelName = ConfigManager.geminiModel;

    // Gemini models support system instructions
    const model = this.genAI.getGenerativeModel({
      model: modelName,
      systemInstruction: systemInstruction,
    });

    const prompt = `Complete the following ${context.languageId} code:\n${context.precedingText}`;

    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      return {
        items: [text],
        provider: this.id,
      };
    } catch (error) {
      console.error("Gemini Completion Error:", error);
      throw error;
    }
  }
}
