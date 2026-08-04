import { Request, Response, NextFunction } from 'express';

/**
 * Validates query params for GET /api/forecasts (the list endpoint).
 *
 * NOTE: There is intentionally no validation yet for a single-resource
 * :id lookup — that gap is discovered in Lab 2A and planned/implemented
 * in Lab 2B and Lab 3.
 */
export function validateListQuery(req: Request, res: Response, next: NextFunction): void {
  const { minConfidence } = req.query;

  if (minConfidence === undefined) {
    next();
    return;
  }

  const min = Number(minConfidence);

  if (Number.isNaN(min) || min < 0 || min > 1) {
    res.status(400).json({
      error: 'minConfidence must be a number between 0 and 1.',
    });
    return;
  }

  next();
}
