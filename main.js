const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const scraper = require("./src/scraper");
const sheets = require("./src/sheets");
const { aoaToJson } = require("./src/utils");
const { closeBrowser } = require("./src/browser-manager");

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
    },
  });

  mainWindow.loadFile("renderer/index.html");
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

ipcMain.handle("scrape", async (event, url, listBody) => {
  try {
    return await scraper.scrape(url, listBody, (percent, message) => {
      mainWindow.webContents.send("scrape-progress", { percent, message });
    });
  } catch (error) {
    console.error("Scrape error:", error);
    throw error;
  }
});

ipcMain.handle(
  "save-to-sheet",
  async (event, sheetId, range, rows, keyFilePath) => {
    try {
      await sheets.appendRows({ sheetId, range, rows, keyFilePath });
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  },
);

ipcMain.handle("fetch-sheet", async (event, sheetId, range, keyFilePath) => {
  try {
    const values = await sheets.getValues({ sheetId, range, keyFilePath });
    const jsons = aoaToJson(values);
    return { success: true, values: jsons };
  } catch (err) {
    return { success: false, error: err.message };
  }
});
