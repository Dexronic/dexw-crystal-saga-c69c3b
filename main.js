const { app, BrowserWindow, Menu, shell } = require("electron");
const path = require("node:path");

const APP_NAME = "Crystal Saga";
const START_URL = "https://crystalsaga.base44.app/";

let mainWindow = null;
let splash = null;
let splashTimer = null;

// The game's settings and saves live in the app's own folder.
app.setName(APP_NAME);
app.setPath("userData", path.join(app.getPath("appData"), APP_NAME));

function closeSplash() {
  if (splashTimer) {
    clearTimeout(splashTimer);
    splashTimer = null;
  }
  if (splash && !splash.isDestroyed()) splash.destroy();
  splash = null;
}

function openSplash() {
  splash = new BrowserWindow({
    width: 460,
    height: 300,
    frame: false,
    resizable: false,
    center: true,
    show: true,
    backgroundColor: "#0E0F14",
    webPreferences: { contextIsolation: true, nodeIntegration: false },
  });
  splash.loadFile(path.join(__dirname, "splash.html"));
  // A slow page must never leave the splash up forever.
  splashTimer = setTimeout(closeSplash, 30000);
}

function openGame() {
  mainWindow = new BrowserWindow({
    show: false,
    fullscreen: true,
    backgroundColor: "#0E0F14",
    title: APP_NAME,
    autoHideMenuBar: true,
    icon: path.join(__dirname, "build", "splash-logo.png"),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
      backgroundThrottling: false,
    },
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.loadURL(START_URL);

  // The splash stays up until the game has painted its first page.
  mainWindow.webContents.on("did-finish-load", () => {
    closeSplash();
    mainWindow.show();
    mainWindow.focus();
    mainWindow.setFullScreen(true);
  });

  // Links that leave the game open in the default browser.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  // F11 toggles fullscreen; the game keeps every other key.
  mainWindow.webContents.on("before-input-event", (event, input) => {
    if (input.type === "keyDown" && input.key === "F11") {
      mainWindow.setFullScreen(!mainWindow.isFullScreen());
      event.preventDefault();
    }
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  openSplash();
  openGame();
  app.on("activate", () => {
    if (!mainWindow) openGame();
  });
});

app.on("window-all-closed", () => app.quit());
