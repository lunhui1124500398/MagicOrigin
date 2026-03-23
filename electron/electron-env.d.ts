/// <reference types="vite-plugin-electron/electron-env" />
import type { MagicOriginApi } from '../src/shared/types/app'

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      /**
       * The built directory structure
       *
       * ```tree
       * dist
       * ├─ index.html
       * └─ dist-electron
       *    ├─ main.js
       *    └─ preload.js
       * ```
       */
      APP_ROOT: string
      /** /dist/ or /public/ */
      VITE_PUBLIC: string
    }
  }

  interface Window {
    magicOrigin: MagicOriginApi
  }
}

export {}
