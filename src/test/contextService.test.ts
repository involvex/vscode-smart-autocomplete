import { ContextService } from "../services/contextService";
import * as vscode from "vscode";
import * as assert from "assert";

suite("ContextService Tests", () => {
  test("Context extraction window limits", async () => {
    // Mocking a document is hard without opening one.
    // We will open a unified diff or create a new untitled document.

    const document = await vscode.workspace.openTextDocument({
      content: "A".repeat(20000) + "\nCURSOR\n" + "B".repeat(20000),
      language: "plaintext",
    });

    const editor = await vscode.window.showTextDocument(document);
    const position = new vscode.Position(1, 0); // At "CURSOR"
    editor.selection = new vscode.Selection(position, position);

    const service = new ContextService();
    const context = service.getContext();

    assert.ok(context, "Context should be returned");
    assert.strictEqual(context?.cursorPosition.line, 1);

    // Check limits
    if (context) {
      assert.ok(
        context.precedingText.length <= 10001,
        "Preceding text should be limited",
      );
      assert.ok(
        context.followingText.length <= 10001,
        "Following text should be limited",
      );
    }
  });
});
