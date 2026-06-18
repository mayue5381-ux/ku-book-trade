const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  readDB: () => ipcRenderer.invoke('read-db'),
  writeDB: (data) => ipcRenderer.invoke('write-db', data),
  askGemini: (apiKey, prompt) => ipcRenderer.invoke('ask-gemini', apiKey, prompt)
});
