// Simple in-memory mapping from document URI -> line -> reasoning metadata.
// Replace with your real AI backend / LSP calls.

export type ReasonBlock = {
  id: string;
  line: number; // 0-based
  summary: string;
  reasoning: string;
  before?: string;
  after?: string;
};

const store: Record<string, ReasonBlock[]> = {};

export function seedSampleData(rightUri: string) {
  store[rightUri] = [
    {
      id: 'block-1',
      line: 4,
      summary: 'Extracted helper to remove duplication',
      reasoning: `- Extracted duplicated logic into \`formatUser\` helper\n- Improves readability and unit testing\n- Small perf win for repeated calls`,
      before: `const name = user.first + ' ' + user.last;`,
      after: `function formatUser(u) { return u.first + ' ' + u.last }`
    },
    {
      id: 'block-2',
      line: 12,
      summary: 'Added null-check and defensive programming',
      reasoning: `- Prevents crash when response is null\n- Adds early return for clarity`,
      before: `console.log(response.data.items.length)`,
      after: `if (!response?.data) return;`
    }
  ];
}

export function getReasoningForLine(uri: string, line: number) {
  const arr = store[uri];
  if (!arr) return undefined;
  return arr.find(b => b.line === line);
}

export function getAllReasoning(uri: string) {
  return store[uri] || [];
}

export function setReasoning(uri: string, blocks: ReasonBlock[]) {
  store[uri] = blocks;
}