import type { ApiError, Forecast } from '../types/forecast.types';

export async function fetchForecasts(
  minConfidence?: number,
): Promise<Forecast[]> {
  const url =
    minConfidence === undefined
      ? '/api/forecasts'
      : `/api/forecasts?minConfidence=${encodeURIComponent(String(minConfidence))}`;

  const response = await fetch(url);

  if (!response.ok) {
    let message = `Failed to fetch forecasts (${response.status})`;
    try {
      const body = (await response.json()) as ApiError;
      if (body?.error) {
        message = body.error;
      }
    } catch {
      // keep status-based fallback when body isn't JSON / ApiError
    }
    throw new Error(message);
  }

  return response.json() as Promise<Forecast[]>;
}
