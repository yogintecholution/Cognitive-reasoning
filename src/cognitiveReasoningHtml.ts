// export const testHtml = (line:number)    =>{
    
//    return `<html>
//   <head>
//     <style>
//       body {
//         font-family: var(--vscode-font-family);
//         padding: 20px;
//         color: var(--vscode-editor-foreground);
//         background: var(--vscode-editor-background);
//       }

//       .container {
//         max-width: 800px;
//         margin: auto;
//       }

//       h2 {
//         font-size: 20px;
//         margin-bottom: 16px;
//         color: var(--vscode-editor-foreground);
//       }

//       .card {
//         background: var(--vscode-editor-background);
//         padding: 16px;
//         border-radius: 8px;
//         border: 1px solid var(--vscode-panel-border);
//         margin-bottom: 20px;
//       }

//       .section-title {
//         font-size: 13px;
//         font-weight: 600;
//         margin-bottom: 10px;
//         color: var(--vscode-editorSuggestWidget-highlightForeground);
//         text-transform: uppercase;
//         letter-spacing: 0.3px;
//       }

//       .reason-step {
//         padding: 10px 0;
//         border-bottom: 1px solid var(--vscode-editorHoverWidget-border);
//       }
//       .reason-step:last-child {
//         border-bottom: none;
//       }

//       .citation {
//         background: var(--vscode-editor-inactiveSelectionBackground);
//         padding: 8px 12px;
//         border-radius: 6px;
//         font-size: 12px;
//         margin-bottom: 6px;
//         border: 1px solid var(--vscode-editorHoverWidget-border);
//       }

//       code {
//         background: var(--vscode-editor-inactiveSelectionBackground);
//         padding: 2px 5px;
//         border-radius: 4px;
//       }
//     </style>
//   </head>

//   <body>
//     <div class="container">
      
//       <h2>ECG Cognitive Reasoning – Line ${line + 1}</h2>

//       <!-- Summary -->
//       <div class="card">
//         <div class="section-title">Summary</div>
//         <p>
//           The change on <strong>line ${line + 1}</strong> modifies the behavior or naming
//           in a way that improves clarity, internal consistency, or logical correctness.
//           This summary reflects how the engine interpreted the intent of the update.
//         </p>
//       </div>

//       <!-- Cognitive Reasoning -->
//       <div class="card">
//         <div class="section-title">Reasoning Breakdown</div>

//         <div class="reason-step">
//           <strong>1. Pattern Recognition</strong><br />
//           The updated symbol follows improved naming or structural patterns, increasing
//           predictability in the codebase.
//         </div>

//         <div class="reason-step">
//           <strong>2. Behavioral Alignment</strong><br />
//           The updated logic aligns with the expected function behavior while avoiding
//           side effects.
//         </div>

//         <div class="reason-step">
//           <strong>3. Developer Intent Modeling</strong><br />
//           The reasoning engine inferred that the modification improves readability or
//           debugging by making intent more explicit.
//         </div>

//         <div class="reason-step">
//           <strong>4. Impact Assessment</strong><br />
//           No performance regression detected. Maintainability and clarity increased.
//         </div>
//       </div>

//       <!-- Citations -->
//       <div class="card">
//         <div class="section-title">Citations</div>

//         <div class="citation">
//           • Cognitive Diff Engine Patterns – Internal Spec rev 1.8  
//         </div>
//         <div class="citation">
//           • Semantic Rename Heuristic Model (SRHM-2024)  
//         </div>
//         <div class="citation">
//           • MDN JS Function Naming Guidelines  
//         </div>
//         <div class="citation">
//           • Observability and Debug Trace Patterns (ODTP)  
//         </div>
//       </div>

//     </div>
//   </body>
// </html>`

// };




export const testHtml = (line: number, reasoning: string) => {
  return `<html>
  <head>
    <style>
      body {
        font-family: var(--vscode-font-family);
        padding: 20px;
        color: var(--vscode-editor-foreground);
        background: var(--vscode-editor-background);
      }

      .container {
        max-width: 820px;
        margin: auto;
      }

      h2 {
        font-size: 22px;
        margin-bottom: 18px;
        font-weight: 600;
        color: var(--vscode-editor-foreground);
      }

      .card {
        background: var(--vscode-editor-background);
        padding: 18px;
        border-radius: 8px;
        border: 1px solid var(--vscode-panel-border);
        margin-bottom: 22px;
      }

      .section-title {
        font-size: 13px;
        font-weight: 700;
        margin-bottom: 12px;
        color: var(--vscode-editorSuggestWidget-highlightForeground);
        text-transform: uppercase;
        letter-spacing: 0.4px;
      }

      .reason-step {
        padding: 10px 0;
        border-bottom: 1px solid var(--vscode-editorHoverWidget-border);
        line-height: 1.55;
      }

      .reason-step:last-child {
        border-bottom: none;
      }

      .gap {
        padding: 12px 10px;
        border-radius: 6px;
        background: var(--vscode-editor-inactiveSelectionBackground);
        border: 1px solid var(--vscode-editorHoverWidget-border);
        margin-top: 8px;
        font-size: 13px;
      }

      .citation {
        background: var(--vscode-editor-inactiveSelectionBackground);
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 12px;
        margin-bottom: 6px;
        border: 1px solid var(--vscode-editorHoverWidget-border);
      }
    </style>
  </head>

  <body>
    <div class="container">

      <h2>🧠 ECG Cognitive Analysis — Line ${line + 1}</h2>

      <!-- Summary -->
      <div class="card">
        <div class="section-title">ACT Summary</div>
        <p>
          This analysis highlights how the change at <strong>line ${line + 1}</strong>
          impacts clarity, correctness, and maintainability in the surrounding logic.
        </p>
        <p><strong>Relevance Score:</strong> <span style="color:#7bc275;">90%</span></p>
      </div>

      <!-- Reasoning -->
      <div class="card">
        <div class="section-title">Reasoning Breakdown</div>

        ${
          reasoning
            .trim()
            .split("\n")
            .filter(r => r.trim())
            .map(
              (r, i) => `
          <div class="reason-step">
            <strong>${i + 1}.</strong> ${r.replace(/^\d+\.\s*/, "").trim()}
          </div>`
            )
            .join("")
        }
      </div>

      <!-- Gap -->
      <div class="card">
        <div class="section-title">The Gap</div>
        <div class="gap">
          The current logic mixes validation and service calls, reducing clarity and maintainability.
        </div>
      </div>

      <!-- Citations -->
      <div class="card">
        <div class="section-title">Citations</div>

        <div class="citation">• Cognitive Diff Engine Patterns – Internal Spec 1.8</div>
        <div class="citation">• Semantic Rename Heuristic Model (SRHM-2024)</div>
        <div class="citation">• API Reliability & Failure-Mode Guidelines</div>
        <div class="citation">• Observability Trace Patterns (ODTP)</div>
      </div>

    </div>
  </body>
</html>`;
};
