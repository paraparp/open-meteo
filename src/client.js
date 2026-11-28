// Cliente mínimo de Open-Meteo (sin clave, CORS abierto). Devuelve el JSON crudo.
const FORECAST = 'https://api.open-meteo.com/v1/forecast';
const ARCHIVE = 'https://archive-api.open-meteo.com/v1/archive';

const list = (v) => (Array.isArray(v) ? v.join(',') : v);

export function buildUrl(base, { lat, lon, hourly, daily, current, days, start, end, timezone = 'auto' }) {
  const q = new URLSearchParams({ latitude: lat, longitude: lon, timezone });
  if (hourly) q.set('hourly', list(hourly));
  if (daily) q.set('daily', list(daily));
  if (current) q.set('current', list(current));
  if (days) q.set('forecast_days', String(days));
  if (start) q.set('start_date', start);
  if (end) q.set('end_date', end);
  return base + '?' + q;
}

async function get(url, signal, fetchImpl = fetch) {
  const res = await fetchImpl(url, { signal });
  if (!res.ok) throw new Error('Open-Meteo ' + res.status);
  return res.json();
}

/** Previsión. opts: { lat, lon, hourly?, daily?, current?, days?, start?, end?, signal?, fetch? } */
export const fetchForecast = (opts) => get(buildUrl(FORECAST, opts), opts.signal, opts.fetch);

/** Histórico (reanálisis). opts: { lat, lon, start, end, hourly?, daily?, signal?, fetch? } */
export const fetchArchive = (opts) => get(buildUrl(ARCHIVE, opts), opts.signal, opts.fetch);
