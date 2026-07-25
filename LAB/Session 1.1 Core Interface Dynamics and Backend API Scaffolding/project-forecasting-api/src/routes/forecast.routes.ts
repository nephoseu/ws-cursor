import { Router } from 'express';
import { listForecasts } from '../controllers/forecast.controller';
import { validateListQuery } from '../validators/forecast.validator';

const router = Router();

// GET /api/forecasts — list all forecasts, optionally filtered by ?minConfidence=
router.get('/', validateListQuery, listForecasts);

// NOTE: There is intentionally no GET /:id route yet.
// See Lab 2A (Ask for a structural breakdown), Lab 2B (Plan mode), and
// Lab 3 (Scoped endpoint generation) in Session 1.1.

export default router;
