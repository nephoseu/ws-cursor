import { Forecast } from '../types/forecast.types';

/**
 * Sample data only — every project name here is obviously synthetic.
 * Never replace this with real customer, financial, or production data,
 * including during training exercises.
 */
export const forecasts: Forecast[] = [
  { id: '1', projectName: 'Project Atlas', period: '2026-Q3', confidence: 0.82, createdAt: '2026-06-01T09:00:00.000Z' },
  { id: '2', projectName: 'Project Nova', period: '2026-Q3', confidence: 0.65, createdAt: '2026-06-02T09:00:00.000Z' },
  { id: '3', projectName: 'Project Comet', period: '2026-Q4', confidence: 0.91, createdAt: '2026-06-03T09:00:00.000Z' },
  { id: '4', projectName: 'Project Horizon', period: '2026-Q4', confidence: 0.47, createdAt: '2026-06-04T09:00:00.000Z' },
  { id: '5', projectName: 'Project Meridian', period: '2026-Q3', confidence: 0.73, createdAt: '2026-06-05T09:00:00.000Z' },
  { id: '6', projectName: 'Project Solstice', period: '2027-Q1', confidence: 0.58, createdAt: '2026-06-06T09:00:00.000Z' },
  { id: '7', projectName: 'Project Vega', period: '2027-Q1', confidence: 0.88, createdAt: '2026-06-07T09:00:00.000Z' },
  { id: '8', projectName: 'Project Orbit', period: '2026-Q4', confidence: 1.0, createdAt: '2026-06-08T09:00:00.000Z' },
];
