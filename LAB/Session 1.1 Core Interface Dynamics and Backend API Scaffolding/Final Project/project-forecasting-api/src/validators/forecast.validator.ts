import { Request, Response, NextFunction } from 'express';

/**
 * Validates query params for GET /api/forecasts (the list endpoint).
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

/**
 * Validates the :id route param for GET /api/forecasts/:id.
 */
export function validateIdParam(req: Request, res: Response, next: NextFunction): void {
  const { id } = req.params;

  if (id === undefined || id.trim() === '') {
    res.status(400).json({
      error: 'id must be a non-empty string.',
    });
    return;
  }

  next();
}
