import {
  IProvider,
  ICompletionContext,
  ICompletionResult,
} from "../api/provider";
import { ProviderManager } from "../services/providerManager";
import * as vscode from "vscode";
import * as assert from "assert";

class MockProvider implements IProvider {
  constructor(
    public id: string,
    public name: string,
  ) {}
  async generateCompletions(
    context: ICompletionContext,
    token: vscode.CancellationToken,
  ): Promise<ICompletionResult> {
    return { items: ["mock"], provider: this.id };
  }
}

suite("ProviderManager Tests", () => {
  test("Modules registry", () => {
    const manager = new ProviderManager();
    const p1 = new MockProvider("p1", "Provider 1");

    manager.registerProvider(p1);
    assert.ok(manager.getProvider("p1"));
    assert.strictEqual(manager.getProvider("p1")?.name, "Provider 1");
  });

  test("Active provider switching", () => {
    const manager = new ProviderManager();
    const p1 = new MockProvider("p1", "Provider 1");
    const p2 = new MockProvider("p2", "Provider 2");

    manager.registerProvider(p1);
    manager.registerProvider(p2);

    manager.setActiveProvider("p2");
    assert.strictEqual(manager.getActiveProviderId(), "p2");

    manager.setActiveProvider("unknown");
    // Should fallback or remain? Implementation detail.
    // Assuming implementation keeps it if registered, or undefined if not.
    // Checking current implementation behavior: definition says it just sets the string.
  });
});
