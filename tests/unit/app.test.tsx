import { render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../src/renderer/App'
import type { MagicOriginApi } from '../../src/shared/types/app'

const mockApi: MagicOriginApi = {
  getAppMetadata: vi.fn().mockResolvedValue({
    appName: 'MagicOrigin',
    version: '0.1.0',
    platform: 'win32',
    electronVersion: '30.5.1',
    chromeVersion: '124.0.0.0',
    nodeVersion: '22.16.0',
  }),
  onMainProcessMessage: vi.fn((callback) => {
    callback('Main process connected')
    return () => undefined
  }),
}

describe('App', () => {
  beforeEach(() => {
    window.magicOrigin = mockApi
  })

  it('renders the project shell and app metadata', async () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'MagicOrigin' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Phase 2 Focus/i)).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getByText('30.5.1')).toBeInTheDocument()
    })
  })
})
