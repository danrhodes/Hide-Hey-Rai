const toggle = document.getElementById('toggle');
const status = document.getElementById('status');
document.getElementById('ver').textContent = chrome.runtime.getManifest().version;

function show(text, cls) { status.textContent = text; status.className = cls; }

async function refresh() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try {
    const r = await chrome.tabs.sendMessage(tab.id, { type: 'status' });
    if (!r.enabled) show('Disabled. Launcher visible.', 'warn');
    else if (r.count > 0) show(`Active. ${r.count} launcher hidden on this page.`, 'ok');
    else show('Enabled. No launcher on this page.', 'mute');
  } catch (_) {
    show('Not a watchguard.com page.', 'mute');
  }
}

chrome.storage.sync.get({ enabled: true }, (v) => { toggle.checked = v.enabled; refresh(); });
toggle.addEventListener('change', async () => {
  await chrome.storage.sync.set({ enabled: toggle.checked });
  setTimeout(refresh, 250);
});
