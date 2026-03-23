export interface AppMetadata {
  appName: string
  version: string
  platform: string
  electronVersion: string
  chromeVersion: string
  nodeVersion: string
}

export interface MagicOriginApi {
  getAppMetadata: () => Promise<AppMetadata>
  onMainProcessMessage: (callback: (message: string) => void) => () => void
}
