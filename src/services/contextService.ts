import { ICompletionContext } from "../api/provider";
import * as vscode from "vscode";

export class ContextService {
  /**
   * Captures the current context from the active text editor.
   */
  public getContext(): ICompletionContext | undefined {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      return undefined;
    }

    const document = editor.document;
    const position = editor.selection.active;

    // Get the full content
    const activeFileContent = document.getText();

    // Get text before cursor (up to a reasonable limit to avoid huge payload if not needed,
    // though for now we take context as mostly preceding)
    // For many LLMs, we want a window around the cursor.
    // Let's grab the whole document for now, as the providers will decide how to slice it or the prompt template will.
    // But `precedingText` is specifically requested in the interface.

    const precedingText = document.getText(
      new vscode.Range(new vscode.Position(0, 0), position),
    );

    const followingText = document.getText(
      new vscode.Range(
        position,
        document.lineAt(document.lineCount - 1).range.end,
      ),
    );

    return {
      activeFileContent,
      cursorPosition: position,
      precedingText,
      followingText,
      languageId: document.languageId,
    };
  }

  /**
   * Future: Implement clipboard access, project awareness, etc.
   */
}
