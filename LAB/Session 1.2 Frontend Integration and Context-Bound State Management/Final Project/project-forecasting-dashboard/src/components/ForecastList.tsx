import { useEffect, useRef } from 'react';
import { ForecastCard } from './ForecastCard';
import type { Forecast } from '../types/forecast.types';
import '../styles/dashboard.css';

interface ForecastListProps {
  forecasts: Forecast[];
}

export function ForecastList({ forecasts }: ForecastListProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  // #region agent log
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const cs = getComputedStyle(el);
    const sheetRules: string[] = [];
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        for (const rule of Array.from(sheet.cssRules)) {
          if (rule instanceof CSSStyleRule && rule.selectorText === '.forecast-grid') {
            sheetRules.push(
              `${sheet.href ?? 'inline'}: ${rule.style.gridTemplateColumns || '(empty)'} | display=${rule.style.display}`,
            );
          }
        }
      } catch {
        /* cross-origin sheets */
      }
    }
    fetch('http://127.0.0.1:7338/ingest/4a308e41-e077-415a-85da-4ae647f103c2', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '9776ba' },
      body: JSON.stringify({
        sessionId: '9776ba',
        runId: 'pre-fix',
        hypothesisId: 'A',
        location: 'ForecastList.tsx:useEffect',
        message: 'forecast-grid computed + stylesheet rules',
        data: {
          className: el.className,
          clientWidth: el.clientWidth,
          display: cs.display,
          gridTemplateColumns: cs.gridTemplateColumns,
          columnCount: cs.gridTemplateColumns.split(' ').filter(Boolean).length,
          sheetRules,
          childCount: el.children.length,
        },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
  }, [forecasts]);
  // #endregion

  return (
    <div className="forecast-grid" ref={gridRef}>
      {forecasts.map((forecast) => (
        <ForecastCard key={forecast.id} forecast={forecast} />
      ))}
    </div>
  );
}
