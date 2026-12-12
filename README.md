# Crystal Saga — Windows build

This folder is a complete Windows desktop app: an Electron shell that opens
**https://crystalsaga.base44.app/** fullscreen. The GitHub Actions workflow in
`.github/workflows/windows.yml` builds a Windows installer (`app-setup.exe`)
and publishes it to this repository's **latest** release.

## What the installer does

- Installs the game into **its own folder** (by default
  `%LOCALAPPDATA%\Programs\Crystal Saga`, and you can pick another folder during setup).
- Adds a **desktop shortcut** and a Start-menu entry, plus an uninstaller.
- Uses the game logo as the app icon and as the **launch splash screen**.
- Opens the game in a **fullscreen** window with no menu bar; F11 toggles fullscreen.

## Where the build goes

The push itself starts the build. When the run is green, open **Releases** →
**Latest build** and download `app-setup.exe`. Your permanent link:

```
https://github.com/<your-account>/<your-repository>/releases/latest/download/app-setup.exe
```

## Change something

- **Start address** — `main.js` → `START_URL`.
- **App name** — `package.json` → `productName`, and `main.js` → `APP_NAME`.
- **Logo** — replace `build/logo-src.png`; the icon and splash are rebuilt on the next run.
- **Window mode** — `main.js` → `fullscreen: true` on the `BrowserWindow`.

## Signing

The installer is unsigned, so Windows SmartScreen shows a "more info" prompt on
first run. Sign it with your own code-signing certificate before distributing it
widely.
