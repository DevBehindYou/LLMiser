import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { createElement } from 'react';
import { act, create } from 'react-test-renderer';
import { acceptConsent, resetConsentForTests } from '../lib/models/consentRepository.js';

// Resolve the extensionless imports that Next.js normally handles.
const resolution = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('.') && !/\.\w+$/.test(specifier)) specifier += '.js';
    return nextResolve(specifier, context);
  },
});
const { useConverterScreenViewModel } = await import('../viewmodels/useConverterScreenViewModel.js');
resolution.deregister();

test('successful conversions show support before export and can show it again in the same session', async t => {
  const data = new Map();
  const localStorage = { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) };
  const window = Object.assign(new EventTarget(), { localStorage });
  const document = Object.assign(new EventTarget(), { documentElement: { dataset: {} } });
  const globals = { window, document, localStorage };
  const previousGlobals = Object.fromEntries(Object.keys(globals).map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  for (const [key, value] of Object.entries(globals)) {
    Object.defineProperty(globalThis, key, { value, configurable: true });
  }

  let resolveFirst;
  let startFirst;
  const firstStarted = new Promise(resolve => { startFirst = resolve; });
  t.mock.method(globalThis, 'fetch', async (path, options) => {
    if (path === '/api/health') return Response.json({ ok: true });
    if (path === '/api/quota') return Response.json({ enabled: false });
    if (path === '/api/uploads/create') return Response.json({}, { status: 501 });
    assert.equal(path, '/api/convert');
    const name = options.body.get('file').name;
    if (name === 'failed.txt') return Response.json({ detail: 'File could not convert' }, { status: 422 });
    const result = Response.json({ content: '# Converted', filename: name + '.md', original_name: name });
    if (name !== 'first.txt') return result;
    return new Promise(resolve => {
      resolveFirst = () => resolve(result);
      startFirst();
    });
  });

  let screen;
  let renderer;
  function Probe() {
    screen = useConverterScreenViewModel({ openFilePicker() {} });
    return null;
  }
  t.after(() => {
    act(() => renderer?.unmount());
    resetConsentForTests();
    for (const [key, descriptor] of Object.entries(previousGlobals)) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  });

  acceptConsent();
  await act(async () => { renderer = create(createElement(Probe)); });
  const addFiles = (...names) => act(() => screen.converter.addFiles(names.map(name => new File([name], name))));
  assert.equal(screen.tip.visible, false);
  addFiles('first.txt');

  let conversion;
  await act(async () => {
    conversion = screen.converter.convertAll();
    await firstStarted;
  });
  assert.equal(screen.converter.isBusy, true);
  assert.equal(screen.tip.visible, false);
  await act(async () => {
    resolveFirst();
    await conversion;
  });
  assert.equal(screen.converter.results.length, 1);
  assert.equal(screen.tip.visible, true);

  act(() => screen.tip.dismiss('dismiss'));
  assert.equal(screen.tip.visible, false);
  addFiles('failed.txt');
  await act(() => screen.converter.convertAll());
  assert.equal(screen.tip.visible, false);

  addFiles('second.txt', 'third.txt');
  await act(() => screen.converter.convertAll());
  assert.equal(screen.converter.results.length, 3);
  assert.equal(screen.tip.visible, true);
  act(() => screen.recent.selectSession(screen.recent.sessions[0]));
  assert.equal(screen.tip.visible, false);
});
