// reasonHtml.ts
import { ReasoningEntry } from "./DiffEngineModule";

export function reasonHtml(entry: ReasoningEntry) {
  return `
<html>
  <head>
    <style>
      body {
        font-family: var(--vscode-font-family);
        padding: 20px;
        background: var(--vscode-editor-background);
        color: var(--vscode-editor-foreground);
      }
      .card {
        padding: 16px;
        margin-bottom: 16px;
        border-radius: 8px;
        border: 1px solid var(--vscode-panel-border);
      }
      .section-title {
        font-size: 13px;
        margin-bottom: 8px;
        text-transform: uppercase;
        color: var(--vscode-editorSuggestWidget-highlightForeground);
      }
      .reason-step, .citation {
        margin-bottom: 10px;
      }
    </style>
  </head>

  <body>
    <h2>ECG Cognitive Reasoning – Line ${entry.line + 1}</h2>

    <div class="card">
      <div class="section-title">Reasoning</div>
      ${entry.reasoning.map(r => `<div class="reason-step">${r}</div>`).join("")}
    </div>

    <div class="card">
      <div class="section-title">Citations</div>
      ${entry.citations.map(c => `<div class="citation">• ${c}</div>`).join("")}
    </div>
  </body>
</html>`;
}
