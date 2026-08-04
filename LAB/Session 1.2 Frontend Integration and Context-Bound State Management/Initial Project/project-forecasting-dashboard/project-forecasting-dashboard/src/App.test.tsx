import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders the starter placeholder', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /project forecasting dashboard/i })
    ).toBeInTheDocument();
  });
});

// NOTE: This is a deliberately minimal smoke test confirming the test
// runner is wired up correctly (npm test). As you build ForecastList,
// ForecastCard, and the loading/error/empty states in Labs 3 and 4,
// feel free to add tests here for extra practice — it isn't required
// by any lab, but the infrastructure is ready if you want it.
