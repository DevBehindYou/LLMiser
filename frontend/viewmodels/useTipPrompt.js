'use client';

import { useCallback, useState } from 'react';
import { createTipPrompt } from '../lib/models/tipPrompt';

function browserPrompt() {
  try { return createTipPrompt({ storage: window.localStorage }); }
  catch { return createTipPrompt({}); }
}

export function useTipPrompt() {
  const [resultId, setResultId] = useState(null);
  const cancel = useCallback(() => setResultId(null), []);
  const canShow = useCallback(() => browserPrompt().canShow(), []);
  const onConverted = useCallback(id => {
    if (canShow()) setResultId(id);
  }, [canShow]);
  const dismiss = useCallback(action => {
    browserPrompt().snooze(action);
    cancel();
  }, [cancel]);
  return { resultId, onConverted, canShow, cancel, dismiss };
}
