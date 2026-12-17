const ICON = (p) => ({ 16: `icons/${p}-16.png`, 32: `icons/${p}-32.png`, 48: `icons/${p}-48.png`, 128: `icons/${p}-128.png` });
const key = (tabId) => `tab:${tabId}`;

async function render(tabId, total) {
  try {
    if (total > 0) {
      await chrome.action.setIcon({ tabId, path: ICON('on') });
      await chrome.action.setBadgeText({ tabId, text: String(total) });
      await chrome.action.setBadgeBackgroundColor({ tabId, color: '#D71920' });
      if (chrome.action.setBadgeTextColor) await chrome.action.setBadgeTextColor({ tabId, color: '#FFFFFF' });
      await chrome.action.setTitle({ tabId, title: `Hey Rai launcher hidden on this page (${total})` });
    } else {
      await chrome.action.setIcon({ tabId, path: ICON('off') });
      await chrome.action.setBadgeText({ tabId, text: '' });
      await chrome.action.setTitle({ tabId, title: 'Hide Hey Rai Launcher (idle)' });
    }
  } catch (_) { /* tab closed */ }
}

chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg?.type !== 'count' || !sender.tab) return;
  const tabId = sender.tab.id;
  (async () => {
    const k = key(tabId);
    const frames = (await chrome.storage.session.get(k))[k] || {};
    frames[sender.frameId] = msg.count;
    await chrome.storage.session.set({ [k]: frames });
    await render(tabId, Object.values(frames).reduce((a, b) => a + b, 0));
  })();
});

// Reset per-tab state on navigation (content scripts re-report on load).
chrome.tabs.onUpdated.addListener((tabId, info) => {
  if (info.status === 'loading') {
    chrome.storage.session.remove(key(tabId));
    render(tabId, 0);
  }
});
chrome.tabs.onRemoved.addListener((tabId) => chrome.storage.session.remove(key(tabId)));
