import { describe, it, expect } from 'vitest';
import { formatDate } from '../src/utils/formatDate';

// This file starts with 2 tests covering formatDate, the one piece of
// forecast-related logic that already exists in the starter. Lab 3 adds
// real tests for ForecastDashboard itself (mocking fetchForecasts) once
// that component exists — these two are untouched when that happens.

describe('formatDate', () => {
  it('formats an ISO date string into a readable date', () => {
    expect(formatDate('2026-06-01T09:00:00.000Z')).toBe('Jun 1, 2026');
  });

  it('formats a different month and day correctly', () => {
    expect(formatDate('2026-12-25T00:00:00.000Z')).toBe('Dec 25, 2026');
  });
});
