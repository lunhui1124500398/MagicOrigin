import { contextBridge, ipcRenderer, type IpcRendererEvent } from 'electron'
import type { MagicOriginApi } from '../shared/types/app'

const api: MagicOriginApi = {
  getAppMetadata: () => ipcRenderer.invoke('app:get-metadata'),
  onMainProcessMessage: (callback) => {
    const listener = (_event: IpcRendererEvent, message: string) => {
      callback(message)
    }

    ipcRenderer.on('main-process-message', listener)

    return () => {
      ipcRenderer.off('main-process-message', listener)
    }
  },
}

contextBridge.exposeInMainWorld('magicOrigin', api)
