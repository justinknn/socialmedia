const { contextBridge } = require('electron')

// Schritt 1: keine APIs nach außen; später optional IPC für „URL hinzufügen“ etc.
contextBridge.exposeInMainWorld('electronAPI', {})
