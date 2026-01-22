import * as vscode from "vscode";

export interface ICompletionContext {
  activeFileContent: string;
  cursorPosition: vscode.Position;
  precedingText: string;
  followingText: string;
  languageId: string;
  // Future: project context, clipboard, etc.
}

export interface ICompletionResult {
  items: string[]; // text completions
  provider: string; // provider id
}

export interface IProvider {
  id: string;
  name: string;
  generateCompletions(
    context: ICompletionContext,
    token: vscode.CancellationToken,
  ): Promise<ICompletionResult>;

  fetchModels?(): Promise<string[]>;
  validateApiKey?(key: string): Promise<boolean>;
}
