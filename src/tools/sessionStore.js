/**
 * sessionStore.js
 * Per-tab session isolation using sessionStorage.
 * Each tab gets a unique UUID key to prevent cross-tab data leakage.
 * (gemini.md rule #11)
 */

const SESSION_KEY = (() => {
  let k = sessionStorage.getItem('__ib_tab_id__');
  if (!k) {
    k = crypto.randomUUID();
    sessionStorage.setItem('__ib_tab_id__', k);
  }
  return `ib_data_${k}`;
})();

export const sessionStore = {
  set(data) {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(data));
    } catch {
      // sessionStorage full or unavailable — graceful degradation (data stays in React state)
    }
  },
  get() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  clear() {
    sessionStorage.removeItem(SESSION_KEY);
  },
};
