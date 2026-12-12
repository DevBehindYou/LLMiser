import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createTipPrompt, TIP_PROMPT } from '../lib/models/tipPrompt.js';

function memory() {
  const data = new Map();
  return { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) };
}

test('first successful conversion can show the card and dismiss allows another showing', () => {
  const storage = memory();
  const prompt = createTipPrompt({ storage, session: memory() });
  assert.equal(prompt.canShow(), true);
  prompt.snooze('dismiss');
  assert.equal(prompt.canShow(), true);
});

test('old daily and per-session limits no longer suppress the prompt', () => {
  const now = new Date(2026, 11, 12, 12).getTime();
  const storage = memory();
  const session = memory();
  storage.setItem('llmiser_tip_prompt_v1', JSON.stringify({ successes: 3, shownAt: now, hiddenUntil: new Date(2026, 11, 13).getTime() }));
  session.setItem('llmiser_tip_prompt_shown', '1');
  assert.equal(createTipPrompt({ storage, session, now: () => now }).canShow(), true);
});
for (const [action, days] of [['support', 90], ['already-supported', 7]]) {
  test(`${action} snoozes for ${days} local days`, () => {
    let time = new Date(2026, 10, 13, 12).getTime();
    const storage = memory();
    const open = () => createTipPrompt({ storage, session: memory(), now: () => time });
    const prompt = open();
    assert.equal(prompt.canShow(), true);
    prompt.snooze(action);
    const end = new Date(time);
    end.setDate(end.getDate() + days);
    time = end.getTime() - 1;
    assert.equal(open().canShow(), false);
    time++;
    assert.equal(open().canShow(), true);
  });
}

test('the kill switch disables the card and denied storage does not prevent showing', () => {
  const blocked = { getItem() { throw Error('denied'); }, setItem() { throw Error('denied'); } };
  const prompt = createTipPrompt({ storage: blocked });
  assert.equal(prompt.canShow(), true);
  assert.doesNotThrow(() => prompt.snooze('already-supported'));
  const disabled = createTipPrompt({ storage: memory(), config: { ...TIP_PROMPT, enabled: false } });
  assert.equal(disabled.canShow(), false);
});
