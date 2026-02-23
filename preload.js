const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  scrape: (url, listBody) => ipcRenderer.invoke("scrape", url, listBody),
  saveToSheet: (sheetId, range, rows, keyFilePath) =>
    ipcRenderer.invoke("save-to-sheet", sheetId, range, rows, keyFilePath),
  fetchSheet: (sheetId, range, keyFilePath) =>
    ipcRenderer.invoke("fetch-sheet", sheetId, range, keyFilePath),
  onProgress: (callback) => {
    ipcRenderer.on("scrape-progress", (event, data) => callback(data));
  },
});
