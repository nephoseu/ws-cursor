import { formatDate } from '../utils/formatDate';
import type { Forecast } from '../types/forecast.types';
import '../styles/dashboard.css';

interface ForecastCardProps {
  forecast: Forecast;
}

export function ForecastCard({ forecast }: ForecastCardProps) {
  const confidencePercent = Math.round(forecast.confidence * 100);

  return (
    <article className="forecast-card">
      <h3>{forecast.projectName}</h3>
      <p>Period: {forecast.period}</p>
      <p>Confidence: {confidencePercent}%</p>
      <p>Created: {formatDate(forecast.createdAt)}</p>
    </article>
  );
}
