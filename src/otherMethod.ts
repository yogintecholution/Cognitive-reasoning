// // ───────── Text Decoration for Cognitive Reasoning ─────────
// function createCognitiveDecoration() {
//   return vscode.window.createTextEditorDecorationType({
//     after: {
//       contentText: "🧠 Hover for reasoning",
//       margin: "0 0 0 1rem",
//       color: "#FFD700",
//     }
//   });
// }


// /Text Decoration for Cognitive Reasoning

// import * as vscode from 'vscode';

// export function activate(context: vscode.ExtensionContext) {
//   console.log('Diff Decoration Extension Activated');

//   // ─────────────────────────────────────────────────────────────
//   // 1. Decorations for created / modified / deleted lines
//   // ─────────────────────────────────────────────────────────────
//   const createdDecoration = vscode.window.createTextEditorDecorationType({
//     after: {
//       contentText: "🟢 Created",
//       color: "#22c55e",
//       margin: "0 0 0 1rem"
//     }
//   });

//   const modifiedDecoration = vscode.window.createTextEditorDecorationType({
//     after: {
//       contentText: "🟡 Modified",
//       color: "#eab308",
//       margin: "0 0 0 1rem"
//     }
//   });

//   const deletedDecoration = vscode.window.createTextEditorDecorationType({
//     after: {
//       contentText: "🔴 Deleted",
//       color: "#ef4444",
//       margin: "0 0 0 1rem"
//     }
//   });

//   // ─────────────────────────────────────────────────────────────
//   // 2. Command: Apply text decorations in a diff view
//   // ─────────────────────────────────────────────────────────────
//   const disposable = vscode.commands.registerCommand(
//     "diff-hover-sample.showDecorations",
//     async () => {
//       const editors = vscode.window.visibleTextEditors;

//       if (editors.length < 2) {
//         vscode.window.showErrorMessage("Open a diff view first!");
//         return;
//       }

//       // left = original, right = modified
//       const [leftEditor, rightEditor] = editors;

//       // Example logic:
//       // This POC demonstrates decorations.
//       // In real-case diff analysis, you would parse the diff or compare text.

//       // For demo: mark lines 0–2 as modified, 3 as created on right, 4 as deleted on left
//       const modifiedRanges = [
//         new vscode.Range(0, 0, 0, 0),
//         new vscode.Range(1, 0, 1, 0),
//         new vscode.Range(2, 0, 2, 0),
//       ];

//       const createdRanges = [new vscode.Range(3, 0, 3, 0)];
//       const deletedRanges = [new vscode.Range(4, 0, 4, 0)];

//       // Apply decorations
//       rightEditor.setDecorations(modifiedDecoration, modifiedRanges);
//       rightEditor.setDecorations(createdDecoration, createdRanges);
//       leftEditor.setDecorations(deletedDecoration, deletedRanges);

//       vscode.window.showInformationMessage("Diff decorations applied!");
//     }
//   );

//   context.subscriptions.push(disposable);
// }

// export function deactivate() {}



//margins and guters approach

// import * as vscode from 'vscode';

// export function activate(context: vscode.ExtensionContext) {

//   console.log("Gutter Reasoning Extension Activated");

//   // -------------------------------------------------------------------
//   // 1. Gutter Icon Decoration
//   // -------------------------------------------------------------------
//   const gutterDecoration = vscode.window.createTextEditorDecorationType({
//     gutterIconPath: vscode.Uri.joinPath(context.extensionUri, "media/reason.svg"),
//     gutterIconSize: "80%",
//   });

//   // -------------------------------------------------------------------
//   // 2. Margin (line decoration) - text shown in the margin
//   // -------------------------------------------------------------------
//   const marginDecoration = vscode.window.createTextEditorDecorationType({
//     isWholeLine: true,
//     overviewRulerLane: vscode.OverviewRulerLane.Right,
//     after: {
//       contentText: "💡 Hover here for cognitive reasoning",
//       margin: "0 0 0 0",
//       color: "#0A84FF",
      
//     },
//   });

//   // -------------------------------------------------------------------
//   // 3. Command to apply the line markers
//   // -------------------------------------------------------------------
//   const disposable = vscode.commands.registerCommand(
//     "diff-hover-sample.showMarkers",
//     async () => {
//       const editors = vscode.window.visibleTextEditors;

//       if (editors.length < 2) {
//         vscode.window.showErrorMessage("Please open a diff view first.");
//         return;
//       }

//       const [left, right] = editors;

//       // 🔍 Example: Apply reasoning markers to specific lines
//       const reasonLinesRight = [
//         new vscode.Range(6, 0, 6, 0), // line 2
//         // new vscode.Range(3, 0, 3, 0), // line 4
//       ];

//       const reasonLinesLeft = [
//         new vscode.Range(0, 0, 0, 0), // deleted line marker
//       ];

//       // Apply to right editor (modified file)
//       right.setDecorations(gutterDecoration, reasonLinesRight);
//       right.setDecorations(marginDecoration, reasonLinesRight);

//       // Apply to left editor (original file)
//       left.setDecorations(gutterDecoration, reasonLinesLeft);
//       left.setDecorations(marginDecoration, reasonLinesLeft);

//       vscode.window.showInformationMessage("Gutter + margin reasoning markers applied.");
//     }
//   );

//   // -------------------------------------------------------------------
//   // 4. Hover Provider to show reasoning tooltip
//   // -------------------------------------------------------------------
//   vscode.languages.registerHoverProvider({ pattern: "**" }, {
//     provideHover(doc, pos) {
//       const lineNum = pos.line;

//       const reasoningMap: Record<number, string> = {
//         // 0: "This line was removed because it was redundant.",
//         // 1: "This line was added to improve readability.",
//         6: "This line was modified to fix performance issues."
//       };

//       if (reasoningMap[lineNum]) {
//         return new vscode.Hover(`🧠 **Reasoning**\n\n${reasoningMap[lineNum]}`);
//       }

//       return undefined;
//     }
//   });

//   context.subscriptions.push(disposable);
// }

// export function deactivate() {}




// import * as vscode from 'vscode';

// export function activate(context: vscode.ExtensionContext) {
//   // 1️⃣ Register Hover Provider for diff + normal editors
//   const selector: vscode.DocumentSelector = [
//     { scheme: 'file', language: 'javascript' },
//     { scheme: 'untitled', language: 'javascript' },

//     // diff editor uses these schemes
//     { scheme: 'vscode', language: 'javascript' },       // LEFT (original)
//     { scheme: 'vscode-diff', language: 'javascript' }   // RIGHT (modified)
//   ];

//   const hoverProvider = vscode.languages.registerHoverProvider(selector, {
//     provideHover(document, position, token) {
//       return new vscode.Hover({
//         language: 'markdown',
//         value: `### 🔍 Custom Hover  
// This hover works **inside diff view**.`
//       });
//     }
//   });

//   context.subscriptions.push(hoverProvider);

//   // 2️⃣ Register command to open the diff
//   const showDiffCmd = vscode.commands.registerCommand(
//     'extension.showDiffWithHover',
//     async () => {
//       // Create two temporary documents
//       const left = await vscode.workspace.openTextDocument({
//         content: `function oldVersion() {
//   console.log("Old code");
// }`,
//         language: 'javascript'
//       });

//       const right = await vscode.workspace.openTextDocument({
//         content: `function newVersion() {
//   console.log("New code here!");
// }`,
//         language: 'javascript'
//       });

//       // Create URIs required by diff editor
//       const leftUri = left.uri;
//       const rightUri = right.uri;

//       // 3️⃣ Show the diff view
//       await vscode.commands.executeCommand(
//         'vscode.diff',
//         leftUri,
//         rightUri,
//         "Old vs New (Hover Enabled)"
//       );
//     }
//   );

//   context.subscriptions.push(showDiffCmd);
// }

// export function deactivate() {}



// new approach

// import * as vscode from 'vscode';
// import { URLSearchParams } from 'url';

// // ─────────────────────────────────────────────────────────────
// // 1. Content Provider (Virtual Document)
// // ─────────────────────────────────────────────────────────────
// class VirtualDiffProvider implements vscode.TextDocumentContentProvider {
//   private _onDidChange = new vscode.EventEmitter<vscode.Uri>();
//   onDidChange = this._onDidChange.event;

//   // Provide virtual document content dynamically
//   provideTextDocumentContent(uri: vscode.Uri): string {
//     const params = new URLSearchParams(uri.query);
//     return params.get("content") || "// empty diff document";
//   }

//   // Call this to update content
//   update(uri: vscode.Uri) {
//     this._onDidChange.fire(uri);
//   }
// }

// // ─────────────────────────────────────────────────────────────
// // 2. Activate Extension
// // ─────────────────────────────────────────────────────────────
// export function activate(context: vscode.ExtensionContext) {
//   const provider = new VirtualDiffProvider();
//   const providerScheme = "ghost";

//   // Register the provider
//   context.subscriptions.push(
//     vscode.workspace.registerTextDocumentContentProvider(providerScheme, provider)
//   );

//   // Register hover provider (works in diff)
//   const hover = vscode.languages.registerHoverProvider(
//     [
//       { scheme: providerScheme, language: "javascript" },
//       { scheme: "vscode-diff", language: "javascript" }
//     ],
//     {
//       provideHover(doc, pos) {
//         return new vscode.Hover(
//           `### 🔍 Hover Info\nWorks in **diff view** using virtual docs.`
//         );
//       }
//     }
//   );
//   context.subscriptions.push(hover);

//   // Command to open virtual diff
//   const cmd = vscode.commands.registerCommand(
//     "diff-hover-sample.showVirtualDiff",
//     async () => {
//       const leftContent = `
// function oldVersion() {
//   console.log("Old code");
// }
//       `;

//       const rightContent = `
// function newVersion() {
//   console.log("New code here!");
// }
//       `;

//       const leftUri = vscode.Uri.parse(
//         `${providerScheme}://diff/left.js?${new URLSearchParams({ content: leftContent })}`
//       );

//       const rightUri = vscode.Uri.parse(
//         `${providerScheme}://diff/right.js?${new URLSearchParams({ content: rightContent })}`
//       );

//       await vscode.commands.executeCommand(
//         "vscode.diff",
//         leftUri,
//         rightUri,
//         "Ghost Diff (Virtual)"
//       );
//     }
//   );

//   context.subscriptions.push(cmd);
// }

// export function deactivate() {}








      // Apply decoration after a small delay to ensure editor is open
    // setTimeout(() => {
    //   const activeEditor = vscode.window.visibleTextEditors.find(
    //     (editor) => editor.document.uri.toString() === rightUri.toString()
    //   );
    //   if (activeEditor) {
    //     const deco = createCognitiveDecoration();

    //     // Example: decorate lines 0 and 3
    //     const ranges = [
    //       new vscode.Range(1, 0, 1, 0),
    //       new vscode.Range(7, 0, 7, 0),
    //     ];
    //     activeEditor.setDecorations(deco, ranges);
    //   }
    // }, 500);