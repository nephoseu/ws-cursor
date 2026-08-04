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

/**
 * GET /api/forecasts/:id
 * Returns a single forecast by id, or 404 if not found.
 */
export function getForecastById(req: Request, res: Response): void {
  const { id } = req.params;

  // #region agent log
  fetch('http://127.0.0.1:7870/ingest/5a514636-128f-4ac0-a470-a8f2fae1e9f6',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'3e4507'},body:JSON.stringify({sessionId:'3e4507',location:'forecast.controller.ts:getForecastById',message:'getForecastById reached',data:{id},timestamp:Date.now(),hypothesisId:'H3-H5'})}).catch(()=>{});
  // #endregion

  const forecast = forecasts.find((f) => f.id === id);

  if (!forecast) {
    res.status(404).json({ error: 'Forecast not found.' });
    return;
  }

  res.status(200).json(forecast);
}
