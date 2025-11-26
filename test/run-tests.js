const http = require('http');
const assert = require('assert');

const opts = { hostname: 'localhost', port: 3000, path: '/api/health', method: 'GET' };
const req = http.request(opts, res => {
  assert.strictEqual(res.statusCode, 200);
  console.log('local health check OK');
  process.exit(0);
});
req.on('error', err => { console.error('request failed', err); process.exit(1); });
req.end();
