const test = require('node:test');
const assert = require('node:assert');
const server = require('../app');

test('home page and health check respond correctly', async () => {
  await new Promise((resolve) => server.listen(0, resolve));
  const url = `http://localhost:${server.address().port}`;
  try {
    const home = await fetch(url);
    assert.strictEqual(home.status, 200);
    assert.match(await home.text(), /Jenkins/);

    const health = await fetch(`${url}/health`);
    assert.deepStrictEqual(await health.json(), { status: 'ok' });
  } finally {
    server.close();
  }
});
