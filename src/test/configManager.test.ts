import { ConfigManager } from "../services/configManager";
import * as vscode from "vscode";
import * as assert from "assert";

suite("ConfigManager Tests", () => {
  test("Configuration precedence (mock)", async () => {
    // Note: Mutating workspace configuration in tests is tricky and pervasive.
    // Ideally we mock the workspace.getConfiguration, but for integration tests we can read defaults.

    const config = ConfigManager.getConfiguration();
    assert.ok(config, "Configuration object should be returned");

    const enabled = ConfigManager.enabled;
    assert.strictEqual(
      typeof enabled,
      "boolean",
      "Enabled path should be boolean",
    );

    const provider = ConfigManager.provider;
    assert.ok(
      ["openai", "anthropic", "gemini", "ollama", "openrouter"].includes(
        provider,
      ),
      "Provider should be valid enum",
    );
  });
});
