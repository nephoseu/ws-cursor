import express from 'express';
import forecastRoutes from './routes/forecast.routes';

const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/forecasts', forecastRoutes);

const PORT = process.env.PORT || 3000;

// Only start listening when this file is run directly (e.g. `npm run dev`),
// not when it's imported by the test suite.
if (require.main === module) {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Project Forecasting API listening on port ${PORT}`);
  });
}

export default app;
