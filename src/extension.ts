import { OpenRouterProvider } from "./providers/openRouterProvider";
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

  // Check for conflicts
  const config = vscode.workspace.getConfiguration("involvex");
  if (config.get("checkConflicts", true)) {
    const conflicts = [
      "GitHub.copilot",
      "supermaven.supermaven",
      "TabNine.tabnine-vscode",
    ];
    const foundConflicts = conflicts.filter(id =>
      vscode.extensions.getExtension(id),
    );

    if (foundConflicts.length > 0) {
      vscode.window
        .showWarningMessage(
          `Detected conflicting extensions: ${foundConflicts.join(", ")}. smart-autocomplete might clash with them.`,
          "Disable Checking",
          "Ignore",
        )
        .then(selection => {
          if (selection === "Disable Checking") {
            config.update(
              "checkConflicts",
              false,
              vscode.ConfigurationTarget.Global,
            );
          }
        });
    }
  }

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

  const openRouterProvider = new OpenRouterProvider(context);
  providerManager.registerProvider(openRouterProvider);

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
      const providerId = await vscode.window.showQuickPick(
        ["openai", "anthropic", "gemini", "openrouter"],
        {
          placeHolder: "Select provider to set API Key for",
        },
      );
      if (!providerId) {
        return;
      }

      const key = await vscode.window.showInputBox({
        placeHolder: `Enter API Key for ${providerId}`,
        password: true,
        validateInput: async value => {
          if (!value) {
            return "API Key cannot be empty";
          }

          // Check if provider supports validation
          const providerInstance = providerManager.getProvider(providerId);
          if (providerInstance && providerInstance.validateApiKey) {
            vscode.window.setStatusBarMessage("Validating API Key...", 2000);
            const isValid = await providerInstance.validateApiKey!(value); // Force unwrap as we checked existence
            if (!isValid) {
              return "Invalid API Key or connection failed.";
            }
          }
          return null;
        },
      });

      if (key) {
        await context.secrets.store(`involvex.${providerId}.apiKey`, key);
        vscode.window.showInformationMessage(
          `API Key for ${providerId} validated and saved.`,
        );
      }
    },
  );

  context.subscriptions.push(setKeyDisposable);

  // Register Select Model command
  const selectModelDisposable = vscode.commands.registerCommand(
    "involvex-smart-autocomplete.selectModel",
    async () => {
      const activeProviderId = providerManager.getActiveProviderId();
      if (!activeProviderId) {
        vscode.window.showErrorMessage("No active provider selected.");
        return;
      }

      const provider = providerManager.getProvider(activeProviderId);
      if (!provider || !provider.fetchModels) {
        vscode.window.showInformationMessage(
          `Provider ${activeProviderId} does not support fetching models dynamically.`,
        );
        return;
      }

      try {
        const models = await vscode.window.withProgress(
          {
            location: vscode.ProgressLocation.Notification,
            title: `Fetching models for ${provider.name}...`,
            cancellable: false,
          },
          async () => {
            return await provider!.fetchModels!();
          },
        );

        if (!models || models.length === 0) {
          vscode.window.showWarningMessage("No models found.");
          return;
        }

        const selectedModel = await vscode.window.showQuickPick(models, {
          placeHolder: `Select a model for ${provider.name}`,
        });

        if (selectedModel) {
          // Update configuration based on provider
          const config = vscode.workspace.getConfiguration("involvex");
          if (activeProviderId === "openrouter") {
            await config.update(
              "openrouter.model",
              selectedModel,
              vscode.ConfigurationTarget.Global,
            );
          } else if (activeProviderId === "ollama") {
            await config.update(
              "ollama.model",
              selectedModel,
              vscode.ConfigurationTarget.Global,
            );
          } else if (activeProviderId === "gemini") {
            await config.update(
              "gemini.model",
              selectedModel,
              vscode.ConfigurationTarget.Global,
            );
          } else if (activeProviderId === "openai") {
            // OpenAI provider hardcoded model in current implementation, might need update if we want it dynamic
            vscode.window.showInformationMessage(
              "OpenAI model selection is currently generic (gpt-3.5-turbo). Config update skipped.",
            );
            return;
          }
          vscode.window.showInformationMessage(`Model set to ${selectedModel}`);
        }
      } catch (error) {
        vscode.window.showErrorMessage(
          `Failed to fetch models: ${error instanceof Error ? error.message : String(error)}`,
        );
      }
    },
  );
  context.subscriptions.push(selectModelDisposable);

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
