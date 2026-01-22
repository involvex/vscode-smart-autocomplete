import * as vscode from "vscode";
import * as assert from "assert";

suite("Extension Integration Suite", () => {
  vscode.window.showInformationMessage("Start all integration tests.");

  test("Extension should be present and active", async () => {
    const ext = vscode.extensions.getExtension(
      "involvex.involvex-smart-autocomplete",
    );
    assert.ok(ext, "Extension should be found");
    if (!ext.isActive) {
      await ext.activate();
    }
    assert.ok(ext.isActive, "Extension should be active");
  });

  test("Commands should be registered", async () => {
    // Wait for registration? Commands are usually available immediately after activation.
    const commands = await vscode.commands.getCommands(true);
    assert.ok(
      commands.includes("involvex-smart-autocomplete.setApiKey"),
      "setApiKey command missing",
    );
    assert.ok(
      commands.includes("involvex-smart-autocomplete.selectModel"),
      "selectModel command missing",
    );
  });

  test("Configuration should have defaults", () => {
    const config = vscode.workspace.getConfiguration("involvex");
    assert.strictEqual(config.get("enabled"), true);
    assert.strictEqual(config.get("provider"), "openai");
  });
});
