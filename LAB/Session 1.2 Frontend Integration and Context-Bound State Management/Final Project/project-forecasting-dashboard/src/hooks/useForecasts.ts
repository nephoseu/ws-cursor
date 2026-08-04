import { useEffect, useState } from 'react';
import { fetchForecasts } from '../api/forecastApi';
import type { Forecast } from '../types/forecast.types';

export type ForecastStatus = 'loading' | 'success' | 'error';

export function useForecasts(minConfidence?: number): {
  status: ForecastStatus;
  forecasts: Forecast[];
  error: string | null;
} {
  const [status, setStatus] = useState<ForecastStatus>('loading');
  const [forecasts, setForecasts] = useState<Forecast[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    setStatus('loading');
    setError(null);

    fetchForecasts(minConfidence)
      .then((data) => {
        if (cancelled) return;
        setForecasts(data);
        setStatus('success');
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setForecasts([]);
        setError(err instanceof Error ? err.message : 'Failed to fetch forecasts');
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [minConfidence]);

  return { status, forecasts, error };
}
