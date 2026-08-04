import request from 'supertest';
import app from '../src/server';

describe('GET /health', () => {
  it('returns 200 and an ok status', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});

describe('GET /api/forecasts', () => {
  it('returns 200 and a non-empty list of forecasts', async () => {
    const res = await request(app).get('/api/forecasts');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('returns forecasts shaped like the Forecast type', async () => {
    const res = await request(app).get('/api/forecasts');
    const [first] = res.body;
    expect(first).toHaveProperty('id');
    expect(first).toHaveProperty('projectName');
    expect(first).toHaveProperty('period');
    expect(first).toHaveProperty('confidence');
    expect(first).toHaveProperty('createdAt');
  });

  it('filters by minConfidence when provided', async () => {
    const res = await request(app).get('/api/forecasts?minConfidence=0.8');
    expect(res.status).toBe(200);
    expect(
      res.body.every((forecast: { confidence: number }) => forecast.confidence >= 0.8)
    ).toBe(true);
  });

  it('rejects a non-numeric minConfidence', async () => {
    const res = await request(app).get('/api/forecasts?minConfidence=not-a-number');
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('rejects a minConfidence outside the 0–1 range', async () => {
    const res = await request(app).get('/api/forecasts?minConfidence=1.5');
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});

// NOTE: There are intentionally no tests for GET /api/forecasts/:id yet.
// That endpoint is planned in Lab 2B, implemented in Lab 3, and its own
// tests are added as part of Lab 3, step 4.
