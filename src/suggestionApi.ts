import * as vscode from "vscode";

export async function getDummyApiSuggestion(doc: vscode.TextDocument) {
  return {
    line: 20,
    oldText: "function abc(a, b) {\n  return a + b;\n}",
    newText: "function demo(a, b) {\n  // optimized\n  return (a + b) * 1;\n}",
    reasoning: "Renamed function for clarity and improved numeric operation."
  };
}
