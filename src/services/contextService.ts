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

    // Get text before cursor (up to a reasonable limit to avoid huge payload)
    // Most models have a context window. Let's send ~2000 lines or ~80k chars max for now,
    // or better yet, just slice the text.
    const MAX_CONTEXT_CHARS = 10000; // Conservative limit for speed/cost

    const offset = document.offsetAt(position);
    const startOffset = Math.max(0, offset - MAX_CONTEXT_CHARS);
    const endOffset = Math.min(
      document.getText().length,
      offset + MAX_CONTEXT_CHARS,
    );

    const precedingText = document.getText(
      new vscode.Range(document.positionAt(startOffset), position),
    );

    const followingText = document.getText(
      new vscode.Range(position, document.positionAt(endOffset)),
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
