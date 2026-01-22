import { AnthropicProvider } from "./providers/anthropicProvider";
import { CompletionService } from "./services/completionService";
import { ProviderManager } from "./services/providerManager";
import { OpenAIProvider } from "./providers/openaiProvider";
import { OllamaProvider } from "./providers/ollamaProvider";
import { GeminiProvider } from "./providers/geminiProvider";
import { ContextService } from "./services/contextService";
import { ConfigManager } from "./services/configManager";
import * as vscode from "vscode";

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
  // Use the console to output diagnostic information (console.log) and errors (console.error)
  // This line of code will only be executed once when your extension is activated
  console.log(
    'Congratulations, your extension "involvex-smart-autocomplete" is now active!',
  );

  // The command has been defined in the package.json file
  // Now provide the implementation of the command with registerCommand
  // The commandId parameter must match the command field in package.json
  const providerManager = new ProviderManager();
  const openaiProvider = new OpenAIProvider(context);
  const anthropicProvider = new AnthropicProvider(context);
  const geminiProvider = new GeminiProvider(context);
  const ollamaProvider = new OllamaProvider(context);

  providerManager.registerProvider(openaiProvider);
  providerManager.registerProvider(anthropicProvider);
  providerManager.registerProvider(geminiProvider);
  providerManager.registerProvider(ollamaProvider);
  providerManager.setActiveProvider(ConfigManager.provider);

  const contextService = new ContextService();
  const completionService = new CompletionService(
    providerManager,
    contextService,
  );

  const completionProvider =
    vscode.languages.registerInlineCompletionItemProvider(
      { pattern: "**" },
      completionService,
    );

  context.subscriptions.push(completionProvider);
  context.subscriptions.push(completionService);

  // Register Set API Key command
  const setKeyDisposable = vscode.commands.registerCommand(
    "involvex-smart-autocomplete.setApiKey",
    async () => {
      const provider = await vscode.window.showQuickPick(
        ["openai", "anthropic", "gemini"],
        {
          placeHolder: "Select provider to set API Key for",
        },
      );
      if (!provider) {
        return;
      }

      const key = await vscode.window.showInputBox({
        placeHolder: `Enter API Key for ${provider}`,
        password: true,
      });
      if (key) {
        await context.secrets.store(`involvex.${provider}.apiKey`, key);
        vscode.window.showInformationMessage(`API Key for ${provider} saved.`);
      }
    },
  );

  context.subscriptions.push(setKeyDisposable);

  // Register HelloWorld (keep or remove?)
  const disposable = vscode.commands.registerCommand(
    "involvex-smart-autocomplete.helloWorld",
    async () => {
      // Test completion trigger manually
      const editor = vscode.window.activeTextEditor;
      if (editor) {
        const contextService = new ContextService();
        const context = contextService.getContext();

        if (context) {
          const result = await providerManager.generateCompletions(
            context,
            new vscode.CancellationTokenSource().token,
          );

          if (result && result.items.length > 0) {
            vscode.window.showInformationMessage(
              `Completion using ${result.provider}: ${result.items[0]}`,
            );
          } else {
            vscode.window.showInformationMessage("No completion generated.");
          }
        }
      }
    },
  );

  context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}
