
export interface StructuredPrompt {
  role: string;
  task: string;
  context: string;
  reasoning: string;
  outputFormat: string;
  stopConditions: string;
}
