/**
 * Medias de las variables `vars` de `hourly` (timezone=auto) en las horas
 * [startHour, startHour + hours) de las fechas dadas. null si falta alguna.
 */
export function averageHours(hourly, dates, startHour, hours, vars = ['temperature_2m', 'relative_humidity_2m']) {
  const want = new Set(dates);
  const span = Math.max(1, Math.ceil(hours));
  const acc = Object.fromEntries(vars.map((v) => [v, []]));
  (hourly?.time || []).forEach((ts, i) => {
    const [d, hm] = ts.split('T');
    const hour = Number(hm.slice(0, 2));
    if (!want.has(d) || hour < startHour || hour >= startHour + span) return;
    for (const v of vars) if (hourly[v]?.[i] != null) acc[v].push(hourly[v][i]);
  });
  const out = {};
  for (const v of vars) {
    if (!acc[v].length) return null;
    out[v] = acc[v].reduce((s, x) => s + x, 0) / acc[v].length;
  }
  out.samples = acc[vars[0]].length;
  return out;
}

/** Concatena varias respuestas `hourly` (p. ej. varios rangos del archivo). */
export function mergeHourly(parts) {
  const out = {};
  for (const p of parts.filter(Boolean)) for (const [k, arr] of Object.entries(p)) (out[k] ||= []).push(...arr);
  return out;
}
