import { useForecasts } from '../hooks/useForecasts';
import { ForecastList } from './ForecastList';

function Header() {
  return <h2>Forecast Dashboard</h2>;
}

export function ForecastDashboard() {
  const { status, forecasts, error } = useForecasts();

  return (
    <>
      <Header />
      {status === 'loading' && <p role="status">Loading forecasts…</p>}
      {status === 'error' && <p role="alert">Couldn't load forecasts: {error}</p>}
      {status === 'success' && forecasts.length === 0 && <p>No forecasts yet.</p>}
      {status === 'success' && forecasts.length > 0 && <ForecastList forecasts={forecasts} />}
    </>
  );
}
