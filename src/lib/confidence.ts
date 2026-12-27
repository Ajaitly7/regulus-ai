// Reads the confidence level the model states in a RAG answer, e.g.
// "Confidence Level: High" or "**Confidence:** Medium", and maps it to a score.
export function parseConfidence(answer: string): number {
  const match = answer.match(/confidence(?:\s+level)?[\s:*_-]*(high|medium|low)\b/i);
  const level = match?.[1]?.toLowerCase();
  if (level === "high") return 0.9;
  if (level === "medium") return 0.65;
  return 0.4;
}
