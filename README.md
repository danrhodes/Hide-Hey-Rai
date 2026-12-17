# Hide Hey Rai Launcher

Edge extension (Manifest V3) that hides the floating **Hey Rai** launcher button on `watchguard.com`.

The button overlaps the **View Config** button in the WatchGuard portal. This extension removes the overlap.

> Unofficial. Not affiliated with or endorsed by WatchGuard.

<img width="378" height="294" alt="image" src="https://github.com/user-attachments/assets/5998e8c5-8668-494e-81af-ed4ba830825b" />

## Features

- Hides `button[data-testid="hey-rai-launcher"]` on `watchguard.com` and all subdomains.
- Toolbar icon is grey when idle. It turns red with a count badge when the button is hidden.
- Popup toggle to enable or disable. The setting syncs across your Edge profile.
- Hides the button before first paint. No flicker.
- Survives Angular re-renders and iframes.
- No network access. Only permission: `storage`.

## Install

### Installer (Windows)

1. Download and extract the release zip.
2. Run `Install.bat`.
3. In `edge://extensions`:
   1. Enable **Developer mode**.
   2. Click **Load unpacked**.
   3. Paste the path from the clipboard (`Ctrl+V`) and select the folder.

### Manual

1. Clone or download this repo.
2. Open `edge://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the `extension` folder.

Edge shows a "developer mode extensions" warning at startup. Click **Keep**.

## Update

1. Replace the files, or run `Install.bat` from the new release.
2. Click **Reload** on the extension in `edge://extensions`.

## Uninstall

1. Remove the extension in `edge://extensions`.
2. Run `Uninstall.bat` to delete `%LOCALAPPDATA%\HideHeyRai`.

## Verify

1. Open a WatchGuard portal page that shows the launcher.
2. Confirm the toolbar icon shows a red `1` badge.
3. In DevTools, confirm the button has computed `display: none`.

## How it works

| File | Role |
|---|---|
| `hide.css` | Sets `display: none !important` on the button, scoped to `html[data-hide-rai="on"]`. |
| `content.js` | Sets the `data-hide-rai` attribute, counts matching buttons with a `MutationObserver`, reports to the background worker. |
| `background.js` | Sums counts per tab across frames. Sets icon, badge and tooltip. |
| `popup.*` | Enable toggle and page status. |

## Limitations

- Matches by `data-testid`. A WatchGuard portal change to that attribute breaks the selector. Update `hide.css` and `content.js`.
- Applies to `watchguard.com` only. Add other domains to `matches` in `manifest.json`.
- Unpacked extensions load per user. Silent fleet deployment needs a signed CRX hosted on a URL and the `ExtensionInstallForcelist` policy.

## Repo layout

```
extension/     Extension source (load this folder)
docs/          Screenshot
Install.bat    Windows installer wrapper
Install.ps1    Copies extension to %LOCALAPPDATA%\HideHeyRai
Uninstall.bat
Uninstall.ps1
```

## License

MIT. Add a `LICENSE` file before publishing.
