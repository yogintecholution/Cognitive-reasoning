// DiffEngineModule.ts
import * as vscode from "vscode";
import { URLSearchParams } from "url";
import { reasonHtml } from "./reasonHtml";

export interface ReasoningEntry {
  line: number;                 // line number in NEW file
  reasoning: string[];          // reasoning steps
  citations: string[];          // citation list
}

export interface DiffEngineConfig {
  oldCode: string;
  newCode: string;
  reasoningData: ReasoningEntry[];
}

export class DiffEngine {
  private provider: vscode.TextDocumentContentProvider;
  private scheme = "ghost";
  private hoverMap: Map<number, ReasoningEntry> = new Map();

  constructor(private context: vscode.ExtensionContext) {

    this.provider = {
      onDidChange: new vscode.EventEmitter<vscode.Uri>().event,
      provideTextDocumentContent(uri) {
        const params = new URLSearchParams(uri.query);
        return params.get("content") || "// empty";
      }
    };

    // Register provider
    context.subscriptions.push(
      vscode.workspace.registerTextDocumentContentProvider(this.scheme, this.provider)
    );
  }

  // ─────────────────────────────────────────────
  // Load diff + reasoning data
  // ─────────────────────────────────────────────
  load(config: DiffEngineConfig) {

    // build hoverMap from reasoning array
    for (const entry of config.reasoningData) {
      this.hoverMap.set(entry.line, entry);
    }

    const leftUri = vscode.Uri.parse(
      `${this.scheme}://diff/old.js?${new URLSearchParams({ content: config.oldCode })}`
    );
    const rightUri = vscode.Uri.parse(
      `${this.scheme}://diff/new.js?${new URLSearchParams({ content: config.newCode })}`
    );

    vscode.commands.executeCommand(
      "vscode.diff",
      leftUri,
      rightUri,
      "ECG Cognitive Diff View"
    );

    this.registerHover();
    this.registerDetailsCommand();
  }

  // ─────────────────────────────────────────────
  // Hover with command link
  // ─────────────────────────────────────────────
  private registerHover() {
    const hoverProvider = vscode.languages.registerHoverProvider(
      [
        { scheme: this.scheme, language: "javascript" },
        { scheme: "vscode-diff", language: "javascript" }
      ],
      {
        provideHover: (doc, pos) => {
          const entry = this.hoverMap.get(pos.line);
          if (!entry) return;

          const cmdUri = `command:ecgDiff.openReasoning?${encodeURIComponent(
            JSON.stringify(entry)
          )}`;

          const md = new vscode.MarkdownString(
            `### Cognitive reasoning  
${entry.reasoning[0]}

[🔍 Click here for reasoning and citations](${cmdUri})`
          );
          md.isTrusted = true;
          return new vscode.Hover(md);
        }
      }
    );

    this.context.subscriptions.push(hoverProvider);
  }

  // ─────────────────────────────────────────────
  // Command: open details panel
  // ─────────────────────────────────────────────
  private registerDetailsCommand() {
    const cmd = vscode.commands.registerCommand(
      "ecgDiff.openReasoning",
      async (entry: ReasoningEntry) => {
        const panel = vscode.window.createWebviewPanel(
          "reasonPanel",
          `ECG Reasoning – Line ${entry.line + 1}`,
          vscode.ViewColumn.Beside,
          {}
        );

        panel.webview.html = reasonHtml(entry);
      }
    );

    this.context.subscriptions.push(cmd);
  }
}