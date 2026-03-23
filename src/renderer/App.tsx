import { useEffect, useState } from 'react'
import './App.css'
import type { AppMetadata } from '../shared/types/app'

const fallbackMetadata: AppMetadata = {
  appName: 'MagicOrigin',
  version: '0.1.0',
  platform: 'win32',
  electronVersion: 'unknown',
  chromeVersion: 'unknown',
  nodeVersion: 'unknown',
}

function App() {
  const [appMetadata, setAppMetadata] = useState<AppMetadata>(fallbackMetadata)
  const [mainMessage, setMainMessage] = useState('Waiting for main process...')

  useEffect(() => {
    let unsubscribe: () => void = () => undefined
    const magicOrigin = window.magicOrigin

    if (!magicOrigin) {
      setMainMessage('Renderer preview mode')
      return () => undefined
    }

    magicOrigin.getAppMetadata().then(setAppMetadata).catch(() => {
      setAppMetadata(fallbackMetadata)
      setMainMessage('Previewing with fallback metadata')
    })

    unsubscribe = magicOrigin.onMainProcessMessage((message) => {
      setMainMessage(message)
    })

    return () => {
      unsubscribe()
    }
  }, [])

  const environmentRows = [
    ['App', appMetadata.appName],
    ['Version', appMetadata.version],
    ['Platform', appMetadata.platform],
    ['Electron', appMetadata.electronVersion],
    ['Chrome', appMetadata.chromeVersion],
    ['Node', appMetadata.nodeVersion],
  ]

  return (
    <main className="shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Phase 1 Completeable Scaffold</p>
          <h1>MagicOrigin</h1>
          <p className="tagline">
            A chemistry-first scientific plotting desktop app with a stronger
            foundation for CSV workflows, chart editing, fitting, and AI
            assistance.
          </p>
        </div>
        <div className="hero-status">
          <span className="status-pill status-pill--ready">
            Build, lint, and test runners wired
          </span>
          <span className="status-pill">{mainMessage}</span>
        </div>
      </section>

      <section className="panel-grid">
        <article className="panel">
          <div className="panel-header">
            <span className="panel-kicker">Environment</span>
            <h2>Verified runtime surface</h2>
          </div>
          <dl className="facts">
            {environmentRows.map(([label, value]) => (
              <div className="facts-row" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </article>

        <article className="panel">
          <div className="panel-header">
            <span className="panel-kicker">Phase 1</span>
            <h2>Foundation checklist</h2>
          </div>
          <ul className="checklist">
            <li>Git repository initialized for local history and branching</li>
            <li>Renderer, preload, and main process directories separated</li>
            <li>Vitest and Playwright smoke tests configured</li>
            <li>Python environment files committed for reproducibility</li>
          </ul>
        </article>

        <article className="panel panel--accent">
          <div className="panel-header">
            <span className="panel-kicker">Phase 2 Focus</span>
            <h2>Next build targets</h2>
          </div>
          <ul className="checklist">
            <li>App shell: Toolbar, DataTable, ChartPanel, PropertyPanel</li>
            <li>Zustand stores for sheet data and chart configuration</li>
            <li>CSV import flow with typed IPC bridge</li>
            <li>Sample data and manual acceptance steps</li>
          </ul>
        </article>

        <article className="panel">
          <div className="panel-header">
            <span className="panel-kicker">Repository</span>
            <h2>Working agreement</h2>
          </div>
          <p className="body-copy">
            Keep executable logic in <code>src/main</code>, narrow browser
            access through <code>src/preload</code>, and treat{' '}
            <code>src/shared</code> as the typed contract between processes.
          </p>
          <p className="body-copy">
            This keeps the project ready for the heavier work coming in CSV
            parsing, curve fitting, and AI orchestration.
          </p>
        </article>
      </section>
    </main>
  )
}

export default App
