export function formatConfidencePercent(confidence: number): string {
  return `${Math.round(clampConfidence(confidence) * 100)}%`;
}

function clampConfidence(value: number): number {
  return Math.min(1, Math.max(0, value));
}
