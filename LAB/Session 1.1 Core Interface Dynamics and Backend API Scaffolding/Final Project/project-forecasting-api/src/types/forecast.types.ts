export interface Forecast {
  id: string;
  projectName: string;
  /** e.g. "2026-Q3" */
  period: string;
  /** 0 to 1 */
  confidence: number;
  /** ISO 8601 timestamp */
  createdAt: string;
}
