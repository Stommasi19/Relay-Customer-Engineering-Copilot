import { useState } from 'react'
import { integrationEvents, tickets } from './data'

type View = 'tickets' | 'logs'

const views: Array<{ id: View; label: string; kicker: string }> = [
  {
    id: 'tickets',
    label: 'Tickets',
    kicker: 'Zendesk queue placeholder',
  },
  {
    id: 'logs',
    label: 'Logs',
    kicker: 'Integration event console placeholder',
  },
]

function App() {
  const [activeView, setActiveView] = useState<View>('tickets')
  const currentView = views.find((view) => view.id === activeView)!

  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            R
          </span>
          <div>
            <p className="eyebrow">Customer Engineering</p>
            <h1>Relay</h1>
          </div>
        </div>

        <nav className="nav-list">
          {views.map((view) => (
            <button
              key={view.id}
              type="button"
              className={view.id === activeView ? 'nav-item active' : 'nav-item'}
              aria-current={view.id === activeView ? 'page' : undefined}
              onClick={() => setActiveView(view.id)}
            >
              <span>{view.label}</span>
              <small>{view.kicker}</small>
            </button>
          ))}
        </nav>
      </aside>

      <section className="workspace">
        <header className="workspace-header">
          <div>
            <p className="eyebrow">Relay MVP</p>
            <h2>{currentView.label}</h2>
          </div>
          <span className="status-pill">PR 1 shell</span>
        </header>

        <section className="empty-panel" aria-labelledby="empty-title">
          <p className="eyebrow">{currentView.kicker}</p>
          <h3 id="empty-title">{currentView.label} view ready for MVP data</h3>
          <p>
            Seeded Zendesk, Jira, GitHub, and log data is available. The inbox
            and console rendering land in the next PRs.
          </p>
          <p className="seed-summary">
            {tickets.length} tickets and {integrationEvents.length} log events seeded.
          </p>
        </section>
      </section>
    </main>
  )
}

export default App
