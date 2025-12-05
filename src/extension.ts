
// src/extension.ts
import * as vscode from "vscode";
import { URLSearchParams } from "url";
import { testHtml } from "./cognitiveReasoningHtml";

// ─────────────────────────────────────────────────────────────
// 1. Virtual Document Provider
// ─────────────────────────────────────────────────────────────
class VirtualDiffProvider implements vscode.TextDocumentContentProvider {
  private _onDidChange = new vscode.EventEmitter<vscode.Uri>();
  onDidChange = this._onDidChange.event;

  provideTextDocumentContent(uri: vscode.Uri): string {
    const params = new URLSearchParams(uri.query);
    return params.get("content") || "// empty diff document";
  }

  update(uri: vscode.Uri) {
    this._onDidChange.fire(uri);
  }
}

// ─────────────────────────────────────────────────────────────
// 2. Activate Extension
// ─────────────────────────────────────────────────────────────
export function activate(context: vscode.ExtensionContext) {
  const provider = new VirtualDiffProvider();
  const scheme = "ghost";

  // Register virtual document provider
  context.subscriptions.push(
    vscode.workspace.registerTextDocumentContentProvider(scheme, provider)
  );

  // ───────── Hover Provider ─────────
  const hoverProvider = vscode.languages.registerHoverProvider(
    [
      { scheme: scheme, language: "javascript" },
      { scheme: "vscode-diff", language: "javascript" },
    ],
    {
      provideHover(document, position) {
        const line = position.line;

        // Line-wise reasoning keyed by zero-based line numbers.
        // These entries correspond to lines in the demo diff content below.
     const hoverMap: Record<number, string> = {
  1: `
1. Using raw fetch without validation caused inconsistent behavior.
2. Refactor introduces centralized API client for consistency.
3. Upstream errors now mapped into stable 502 responses.
  `,
  3: `
1. Missing payload validation could create malformed requests.
2. Added schema validation for email/name to prevent upstream failures.
  `,
  13: `
1. Raw fetch removed in favor of standardized apiClient.
2. Added proper try/catch to handle upstream outages.
  `,
  17: `
1. Direct res.send() removed to avoid leaking backend errors.
2. Normalized success output ensures consistent API shape.
  `,
};

        const text = hoverMap[line];
        if (!text) return;

        const commandUri = `command:diff-hover-sample.openDetails?${encodeURIComponent(
          JSON.stringify([line, text])
        )}`;

   const md = new vscode.MarkdownString(
`**🧠 ECG Cognitive Decision AI (Line ${line + 1})**

**Relevance Score: 95%**

**Reasoning:**
The relevance score is 96% because:
${text}

**The Gap:**
1. The current logic mixes validation and service calls, reducing clarity and maintainability.


[Click for Detailed View](${commandUri})
`
);

        md.isTrusted = true;

        return new vscode.Hover(md);
      },
    }
  );

  context.subscriptions.push(hoverProvider);

  // ───────── Command to Open Virtual Diff ─────────
  const cmd = vscode.commands.registerCommand(
    "diff-hover-sample.showVirtualDiff",
    async () => {
      // Realistic BEFORE code (no comments in the content)
      const oldContent = `
import express from "express";
const router = express.Router();

router.post("/users", async (req, res) => {
  const { email, name } = req.body;

  const response = await fetch("https://api.example.com/users", {
    method: "POST",
    body: JSON.stringify({ email, name }),
    headers: { "Content-Type": "application/json" }
  });

  const data = await response.json();
  res.send(data);
});

export default router;
`;

      // Realistic AFTER code (no comments in the content)
      const newContent = `
import express from "express";
import apiClient from "../services/apiClient.js";
import { validateUserPayload } from "../validation/user.js";

const router = express.Router();

router.post("/users", async (req, res) => {
  const validationError = validateUserPayload(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  try {
    const createdUser = await apiClient.post("/users", req.body);
    res.json(createdUser);
  } catch (err) {
    res.status(502).json({ error: "Upstream service unavailable" });
  }
});

export default router;
`;

      const leftUri = vscode.Uri.parse(
        `${scheme}://diff/left.js?${new URLSearchParams({
          content: oldContent,
        })}`
      );
      const rightUri = vscode.Uri.parse(
        `${scheme}://diff/right.js?${new URLSearchParams({
          content: newContent,
        })}`
      );

      await vscode.commands.executeCommand(
        "vscode.diff",
        leftUri,
        rightUri,
        "Diff View"
      );
    }
  );

  context.subscriptions.push(cmd);

  const openDetailsCmd = vscode.commands.registerCommand(
    "diff-hover-sample.openDetails",
    async (line, text) => {
      const panel = vscode.window.createWebviewPanel(
        "details",
        `Details for Line ${line + 1}`,
        vscode.ViewColumn.Beside,
        {}
      );

      panel.webview.html = testHtml(line, text);
    }
  );

  context.subscriptions.push(openDetailsCmd);
}

// Optional deactivate for completeness
export function deactivate() {}
