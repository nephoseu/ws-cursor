import { Request, Response } from 'express';
import { forecasts } from '../data/forecasts';

/**
 * GET /api/forecasts
 * Returns all forecasts, optionally filtered by a minimum confidence value.
 */
export function listForecasts(req: Request, res: Response): void {
  const { minConfidence } = req.query;

  let result = forecasts;

  if (minConfidence !== undefined) {
    const min = Number(minConfidence);
    result = forecasts.filter((forecast) => forecast.confidence >= min);
  }

  res.status(200).json(result);
}

// NOTE: There is intentionally no getForecastById handler here yet.
// See Lab 2A (Ask for a structural breakdown), Lab 2B (Plan mode), and
// Lab 3 (Scoped endpoint generation) in Session 1.1.
