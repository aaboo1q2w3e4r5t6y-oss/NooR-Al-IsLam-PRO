const { app, BrowserWindow, session, Menu, shell } = require('electron');
const path = require('path');
app.setAppUserModelId('com.noor.islam');
function createWindow() {
  const win = new BrowserWindow({
    width: 1200, height: 800, title: 'نور الإسلام',
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    webPreferences: { contextIsolation: true, autoplayPolicy: 'no-user-gesture-required', backgroundThrottling: false }
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, '..', 'www', 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}
app.whenReady().then(() => {
  // allow mic, camera, location, notifications, media, fullscreen, etc.
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb) => cb(true));
  session.defaultSession.setPermissionCheckHandler(() => true);
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
