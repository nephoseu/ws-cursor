import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { formatDate } from '../src/utils/formatDate';
import { ForecastDashboard } from '../src/components/ForecastDashboard';
import type { Forecast } from '../src/types/forecast.types';

// This file starts with 2 tests covering formatDate, the one piece of
// forecast-related logic that already exists in the starter. Lab 3 adds
// real tests for ForecastDashboard itself (mocking fetchForecasts) once
// that component exists — these two are untouched when that happens.

vi.mock('../src/api/forecastApi', () => ({
  fetchForecasts: vi.fn(),
}));

import { fetchForecasts } from '../src/api/forecastApi';

const mockedFetchForecasts = vi.mocked(fetchForecasts);

const sampleForecasts: Forecast[] = [
  {
    id: '1',
    projectName: 'Project Atlas',
    period: '2026-Q3',
    confidence: 0.82,
    createdAt: '2026-06-01T09:00:00.000Z',
  },
  {
    id: '2',
    projectName: 'Project Nova',
    period: '2026-Q4',
    confidence: 0.71,
    createdAt: '2026-06-15T12:00:00.000Z',
  },
];

describe('formatDate', () => {
  it('formats an ISO date string into a readable date', () => {
    expect(formatDate('2026-06-01T09:00:00.000Z')).toBe('Jun 1, 2026');
  });

  it('formats a different month and day correctly', () => {
    expect(formatDate('2026-12-25T00:00:00.000Z')).toBe('Dec 25, 2026');
  });
});

describe('ForecastDashboard', () => {
  beforeEach(() => {
    mockedFetchForecasts.mockReset();
  });

  it('shows a loading message on initial render', async () => {
    let resolveFetch!: (value: Forecast[]) => void;
    mockedFetchForecasts.mockReturnValue(
      new Promise((resolve) => {
        resolveFetch = resolve;
      }),
    );

    render(<ForecastDashboard />);

    expect(screen.getByText('Loading forecasts…')).toBeInTheDocument();

    resolveFetch([]);
    await waitFor(() => {
      expect(screen.queryByText('Loading forecasts…')).not.toBeInTheDocument();
    });
  });

  it('shows an error message when the fetch rejects', async () => {
    mockedFetchForecasts.mockRejectedValue(new Error('minConfidence must be a number between 0 and 1.'));

    render(<ForecastDashboard />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Error: minConfidence must be a number between 0 and 1.',
    );
  });

  it('renders one card per forecast when the fetch succeeds', async () => {
    mockedFetchForecasts.mockResolvedValue(sampleForecasts);

    render(<ForecastDashboard />);

    await waitFor(() => {
      expect(document.querySelectorAll('.forecast-card')).toHaveLength(2);
    });

    expect(screen.getByText('Project Atlas')).toBeInTheDocument();
    expect(screen.getByText('Project Nova')).toBeInTheDocument();
  });
});
