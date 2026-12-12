const { test } = require('node:test');
const assert = require('node:assert/strict');
const handler = require('../dist/health.js').default;
const binding = require('../health/function.json');
test('health endpoint returns JSON and disables caching', async () => {
  const context = {};
  await handler(context, { method: 'GET' });
  assert.equal(context.res.status, 200);
  assert.deepEqual(context.res.body, { status: 'ok', service: 'peterkam-api' });
  assert.equal(context.res.headers['Content-Type'], 'application/json');
  assert.equal(context.res.headers['Cache-Control'], 'no-store');
});
test('HTTP binding points at compiled handler and exposes GET /api/health', () => {
  assert.equal(binding.scriptFile, '../dist/health.js');
  assert.equal(binding.bindings[0].route, 'health');
  assert.deepEqual(binding.bindings[0].methods, ['get']);
  assert.equal(require('../host.json').extensions.http.routePrefix, 'api');
});
