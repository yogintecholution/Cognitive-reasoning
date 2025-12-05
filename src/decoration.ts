import * as vscode from 'vscode';
import { ReasonBlock, getAllReasoning } from './reasoning-data';

export function createClickableDecoration(context: vscode.ExtensionContext) {
  return vscode.window.createTextEditorDecorationType({
    after: {
      margin: '0 0 0 1rem',
      color: '#0A84FF',
      contentText: '🔍 details',
    },
    rangeBehavior: vscode.DecorationRangeBehavior.OpenOpen
  });
}

export function applyDecorations(editor: vscode.TextEditor, decorationType: vscode.TextEditorDecorationType, uri: vscode.Uri) {
  const items: vscode.DecorationOptions[] = [];
  const blocks = getAllReasoning(uri.toString());
  for (const b of blocks) {
    const line = Math.min(Math.max(b.line, 0), editor.document.lineCount - 1);
    const range = new vscode.Range(line, 0, line, 0);
    items.push({ range, hoverMessage: new vscode.MarkdownString('AI explanation available — click the details') });
  }
  editor.setDecorations(decorationType, items);
}