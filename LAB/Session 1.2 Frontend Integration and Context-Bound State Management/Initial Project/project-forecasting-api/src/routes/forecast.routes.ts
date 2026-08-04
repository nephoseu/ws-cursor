import { Router } from 'express';
import { getForecastById, listForecasts } from '../controllers/forecast.controller';
import { validateIdParam, validateListQuery } from '../validators/forecast.validator';

const router = Router();

// GET /api/forecasts — list all forecasts, optionally filtered by ?minConfidence=
router.get('/', validateListQuery, listForecasts);

// GET /api/forecasts/:id — fetch a single forecast by id
router.get('/:id', validateIdParam, getForecastById);

export default router;
