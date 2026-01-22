import pkg from "../package.json";
import * as path from "path";
import * as fs from "fs";
import { $ } from "bun";

const version = pkg.version;
const vsixName = `involvex-smart-autocomplete-${version}.vsix`;
const distDir = path.join(process.cwd(), "dist");
const vsixPath = path.join(distDir, vsixName);

console.log(`\n🚀 Preparing to publish version ${version}...`);
console.log(`📦 VSIX Path: ${vsixPath}\n`);

// Verify VSIX exists
if (!fs.existsSync(vsixPath)) {
  console.error(`❌ Error: VSIX file not found at ${vsixPath}`);
  console.error("Please run 'bun run package' first.");
  process.exit(1);
}

try {
  // Publish to Open VSX
  console.log("🌐 Publishing to Open VSX Registry...");
  // Using --packagePath is cleaner if supported, but usually just passing the file arg works for typical CLI tools
  // The user requested: ovsx publish .\dist\involvex-smart-autocomplete-<version>.vsix
  await $`ovsx publish ${vsixPath}`;
  console.log("✅ Open VSX publish successful.\n");

  // Publish to VS Code Marketplace
  console.log("🛒 Publishing to VS Code Marketplace...");
  // vsce publish usually builds unless we give it a package.
  // We can pass the package file to avoid rebuild: vsce publish --packagePath <path>
  // BUT user requested 'vsce publish' which defaults to rebuild/publish from source.
  // However, if we just built it, maybe we should use the artifact?
  // Using standard 'vsce publish' as requested by valid command chain.
  await $`vsce publish`;
  console.log("✅ VS Code Marketplace publish successful.\n");
} catch (error) {
  console.error("\n❌ Publish failed:", error);
  process.exit(1);
}
