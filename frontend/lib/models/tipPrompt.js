export const TIP_PROMPT = Object.freeze({
  enabled: true,
  url: 'https://ko-fi.com/devbehindyou',
  supportDays: 90,
  alreadySupportedDays: 7,
});

const KEY = 'llmiser_tip_prompt_v1';

export function createTipPrompt({ storage, now = Date.now, config = TIP_PROMPT }) {
  return {
    canShow() {
      if (!config.enabled) return false;
      try {
        const { shownAt, hiddenUntil } = JSON.parse(storage?.getItem(KEY) || '{}');
        if (!Number.isFinite(hiddenUntil) || hiddenUntil <= now()) return true;
        // Older versions snoozed ordinary dismissals until the next local midnight.
        if (!Number.isFinite(shownAt)) return false;
        return hiddenUntil === new Date(shownAt).setHours(24, 0, 0, 0);
      } catch { return true; }
    },
    snooze(action) {
      if (!config.enabled || (action !== 'support' && action !== 'already-supported')) return;
      try {
        const until = new Date(now());
        until.setDate(until.getDate() + (action === 'support' ? config.supportDays : config.alreadySupportedDays));
        storage?.setItem(KEY, JSON.stringify({ hiddenUntil: until.getTime() }));
      } catch { /* The card still closes when storage is unavailable. */ }
    },
  };
}
