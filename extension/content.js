(() => {
  const SELECTOR = 'button[data-testid="hey-rai-launcher"]';
  const ATTR = 'data-hide-rai';
  const root = document.documentElement;
  let enabled = true;
  let last = -1;
  let timer = null;

  const apply = () => (enabled ? root.setAttribute(ATTR, 'on') : root.removeAttribute(ATTR));
  const count = () => (enabled ? document.querySelectorAll(SELECTOR).length : 0);

  function report() {
    timer = null;
    const n = count();
    if (n === last) return;
    last = n;
    try { chrome.runtime.sendMessage({ type: 'count', count: n }); } catch (_) { /* extension reloaded */ }
  }
  const schedule = () => { if (!timer) timer = setTimeout(report, 150); };

  apply(); // hide immediately, before storage resolves
  chrome.storage.sync.get({ enabled: true }, (v) => {
    enabled = v.enabled;
    apply();
    last = -1;
    schedule();
  });
  chrome.storage.onChanged.addListener((c) => {
    if (c.enabled) { enabled = c.enabled.newValue; apply(); last = -1; schedule(); }
  });
  chrome.runtime.onMessage.addListener((msg, _s, reply) => {
    if (msg && msg.type === 'status') reply({ enabled, count: count() });
  });

  new MutationObserver(schedule).observe(root, { childList: true, subtree: true });
  schedule();
})();
