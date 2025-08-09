// preload stub
const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('electronAPI', {});
