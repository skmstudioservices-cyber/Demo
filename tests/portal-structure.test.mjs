import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');

test('root is the SKM Lab portal with all primary destinations', async () => {
  const html = await read('../index.html');
  for (const route of ['/builds/', '/ideas/', '/designs/', '/audits/', '/near-me/', '/analytics/']) {
    assert.ok(html.includes(route), `missing portal route: ${route}`);
  }
  assert.match(html, /SKM Lab/i);
});

test('Near Me directory keeps its canonical and finder destinations', async () => {
  const html = await read('../near-me/index.html');
  assert.match(html, /canonical[^>]+https:\/\/skm-lab\.pages\.dev\/near-me\//i);
  for (const route of ['/atmsnearme.html', '/hospitalsnearme.html', '/restaurantsnearme.html', '/policestationsnearme.html']) {
    assert.ok(html.includes(route), `missing finder route: ${route}`);
  }
});

test('Ideas route is a real page backed by the existing JSON data', async () => {\n  const html = await read('../ideas/index.html');\n  assert.match(html, /<html lang="en">/i);\n  const behavior = await read('../js/ideas-library.js');
  assert.ok(behavior.includes('/ideas/ideas.json'));\n  assert.ok(html.includes('/js/ideas-library.js'));\n});\n\ntest('all section dashboards load the shared navigation', async () => {
  for (const path of ['../builds/index.html', '../designs/index.html', '../audits/index.html', '../analytics/index.html']) {
    const html = await read(path);
    assert.ok(html.includes('/js/lab-nav.js'), `shared nav missing from ${path}`);
  }
});
