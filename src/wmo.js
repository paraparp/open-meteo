// Código WMO → condición simplificada: sun | moon | partly | cloud | fog | rain | snow | storm
export function wmoToCond(code, isDay = 1, { coarse = false } = {}) {
  let c;
  if (code <= 1) c = isDay ? 'sun' : 'moon';
  else if (code === 2) c = isDay ? 'partly' : 'moon';
  else if (code === 3) c = 'cloud';
  else if (code === 45 || code === 48) c = 'fog';
  else if ((code >= 71 && code <= 77) || code === 85 || code === 86) c = 'snow';
  else if (code >= 95) c = 'storm';
  else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) c = 'rain';
  else c = 'cloud';
  // coarse: solo sun|moon|partly|cloud|rain (sets de iconos reducidos)
  if (coarse) c = { fog: 'cloud', snow: 'cloud', storm: 'rain' }[c] ?? c;
  return c;
}
