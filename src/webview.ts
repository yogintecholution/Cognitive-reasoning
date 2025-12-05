import * as vscode from 'vscode';
import { ReasonBlock } from './reasoning-data';

export function openReasoningWebview(context: vscode.ExtensionContext, block: ReasonBlock) {
  const panel = vscode.window.createWebviewPanel(
    'aiReasoning',
    `AI Reasoning — ${block.id}`,
    { viewColumn: vscode.ViewColumn.Beside, preserveFocus: false },
    { enableScripts: true }
  );

  panel.webview.html = buildHtml(panel.webview, context.extensionUri, block);
}

function buildHtml(webview: vscode.Webview, extUri: vscode.Uri, block: ReasonBlock) {
  // Minimal styling, you can enhance with Tailwind or a framework in your webview build step.
  const escapedReasoning = block.reasoning.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br/>');
  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 16px; }
    pre { background:#f6f8fa; padding:12px; border-radius:6px; }
    .summary { font-size: 14px; margin-bottom:8px }
    .meta { color:#6b7280; font-size:12px }
    .actions { margin-top:12px }
    button { padding:8px 12px; border-radius:6px; border:1px solid #ddd; background: #fff }
  </style>
</head>
<body>
  <h3>Reasoning</h3>
  <div class="summary"><strong>${block.summary}</strong></div>
  <div class="meta">Block ID: ${block.id} • Line: ${block.line + 1}</div>
  <h4>Before</h4>
  <pre>${block.before ?? ''}</pre>
  <h4>After</h4>
  <pre>${block.after ?? ''}</pre>
  <h4>AI Thought Process</h4>
  <div>${escapedReasoning}</div>
  <div class="actions">
    <button id="apply">Apply Change</button>
    <button id="close">Close</button>
  </div>
  <script>
    const vscode = acquireVsCodeApi();
    document.getElementById('close').addEventListener('click', () => vscode.postMessage({ type: 'close' }));
    document.getElementById('apply').addEventListener('click', () => vscode.postMessage({ type: 'apply', id: '${block.id}' }));
  </script>
</body>
</html>`;
}