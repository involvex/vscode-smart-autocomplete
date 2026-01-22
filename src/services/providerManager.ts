import {
  IProvider,
  ICompletionContext,
  ICompletionResult,
} from "../api/provider";
import * as vscode from "vscode";

export class ProviderManager {
  private providers: Map<string, IProvider> = new Map();
  private activeProviderId: string | undefined;

  registerProvider(provider: IProvider) {
    this.providers.set(provider.id, provider);
    console.log(`Provider registered: ${provider.name} (${provider.id})`);
  }

  getProvider(id: string): IProvider | undefined {
    return this.providers.get(id);
  }

  setActiveProvider(id: string) {
    if (this.providers.has(id)) {
      this.activeProviderId = id;
      console.log(`Active provider set to: ${id}`);
    } else {
      console.warn(`Provider ${id} not found.`);
    }
  }

  getActiveProviderId(): string | undefined {
    return this.activeProviderId;
  }

  async generateCompletions(
    context: ICompletionContext,
    token: vscode.CancellationToken,
  ): Promise<ICompletionResult | undefined> {
    if (!this.activeProviderId) {
      return undefined;
    }
    const provider = this.providers.get(this.activeProviderId);
    if (!provider) {
      return undefined;
    }

    try {
      return await provider.generateCompletions(context, token);
    } catch (error) {
      console.error(`Provider ${this.activeProviderId} failed:`, error);
      // TODO: Fallback logic will be implemented here
      return undefined;
    }
  }
}
