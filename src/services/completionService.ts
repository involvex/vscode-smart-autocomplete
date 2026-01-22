import { ProviderManager } from "./providerManager";
import { ICompletionResult } from "../api/provider";
import { ContextService } from "./contextService";
import * as vscode from "vscode";

export class CompletionService implements vscode.InlineCompletionItemProvider {
  private providerManager: ProviderManager;
  private contextService: ContextService;
  private statusBar: vscode.StatusBarItem;

  constructor(
    providerManager: ProviderManager,
    contextService: ContextService,
  ) {
    this.providerManager = providerManager;
    this.contextService = contextService;
    this.statusBar = vscode.window.createStatusBarItem(
      vscode.StatusBarAlignment.Right,
      100,
    );
    this.statusBar.text = "$(light-bulb) AI Ready";
    this.statusBar.show();
  }

  async provideInlineCompletionItems(
    document: vscode.TextDocument,
    position: vscode.Position,
    context: vscode.InlineCompletionContext,
    token: vscode.CancellationToken,
  ): Promise<
    vscode.InlineCompletionList | vscode.InlineCompletionItem[] | undefined
  > {
    // Quick debounce/filter: don't trigger if line is empty (optional, depending on UX)
    // For now, let's trigger on everything but handle cancellation

    this.statusBar.text = "$(sync~spin) AI Generating...";

    try {
      const completionContext = this.contextService.getContext();

      if (!completionContext) {
        return undefined;
      }

      // Add explicit cancellation check
      if (token.isCancellationRequested) {
        return undefined;
      }

      const result = await this.providerManager.generateCompletions(
        completionContext,
        token,
      );

      if (!result || result.items.length === 0) {
        return undefined;
      }

      const items = result.items.map(item => {
        return new vscode.InlineCompletionItem(
          item,
          new vscode.Range(position, position),
        );
      });

      return {
        items,
      };
    } catch (error) {
      console.error("Error providing inline completion:", error);
      return undefined;
    } finally {
      this.statusBar.text = "$(light-bulb) AI Ready";
    }
  }

  dispose() {
    this.statusBar.dispose();
  }
}
