import { test } from 'node:test';
import assert from 'node:assert/strict';
import { averageHours, mergeHourly, wmoToCond, buildUrl } from './index.js';

test('averageHours', () => {
  const h = { time: ['2026-01-01T08:00', '2026-01-01T09:00', '2026-01-01T10:00'], temperature_2m: [5, 10, 20], relative_humidity_2m: [80, 60, 40] };
  assert.deepEqual(averageHours(h, ['2026-01-01'], 9, 2), { temperature_2m: 15, relative_humidity_2m: 50, samples: 2 });
  assert.equal(averageHours(h, ['2026-01-02'], 9, 2), null);
});
test('mergeHourly', () => assert.deepEqual(mergeHourly([{ time: ['a'] }, null, { time: ['b'] }]), { time: ['a', 'b'] }));
test('wmo', () => {
  assert.equal(wmoToCond(0, 0), 'moon');
  assert.equal(wmoToCond(73), 'snow');
  assert.equal(wmoToCond(73, 1, { coarse: true }), 'cloud');
  assert.equal(wmoToCond(95, 1, { coarse: true }), 'rain');
});
test('buildUrl', () => assert.match(buildUrl('x', { lat: 1, lon: 2, hourly: ['a', 'b'] }), /hourly=a%2Cb/));
