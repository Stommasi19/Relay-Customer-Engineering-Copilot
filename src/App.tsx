import { useState } from 'react'
import {
  customers,
  integrationEvents,
  integrations,
  investigationNotes,
  linkedRecords,
  tickets,
  type Ticket,
} from './data'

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

const priorityRank: Record<Ticket['priority'], number> = {
  urgent: 0,
  high: 1,
  normal: 2,
}

const sortedTickets = [...tickets].sort((a, b) => {
  const priorityDelta = priorityRank[a.priority] - priorityRank[b.priority]

  if (priorityDelta !== 0) {
    return priorityDelta
  }

  return Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
})

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value))
}

function getCustomer(ticket: Ticket) {
  return customers.find((customer) => customer.id === ticket.customerId)
}

function getLastEventTime(ticketId: string) {
  return integrationEvents
    .filter((event) => event.ticketId === ticketId)
    .sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt))[0]
    ?.occurredAt
}

function getIntegration(ticket: Ticket) {
  return integrations.find(
    (integration) =>
      integration.customerId === ticket.customerId &&
      integration.provider === ticket.provider,
  )
}

function getFailureEvents(ticket: Ticket) {
  const directEvents = integrationEvents.filter((event) => event.ticketId === ticket.id)
  const fallbackEvents =
    directEvents.length >= 3
      ? directEvents
      : integrationEvents.filter(
          (event) =>
            event.customerId === ticket.customerId &&
            event.provider === ticket.provider,
        )

  return fallbackEvents
    .filter((event) => event.errorType !== 'none')
    .sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt))
}

function getLinkedRecords(ticketId: string) {
  return linkedRecords.filter((record) => record.ticketId === ticketId)
}

function getNotes(ticketId: string) {
  return investigationNotes
    .filter((note) => note.ticketId === ticketId)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
}

function App() {
  const [activeView, setActiveView] = useState<View>('tickets')
  const [selectedTicketId, setSelectedTicketId] = useState(sortedTickets[0].id)
  const currentView = views.find((view) => view.id === activeView)!
  const selectedTicket = tickets.find((ticket) => ticket.id === selectedTicketId)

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
          <span className="status-pill">Static MVP</span>
        </header>

        {activeView === 'tickets' ? (
          <section className="ticket-inbox" aria-label="Assigned tickets">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Ticket</th>
                    <th>Customer</th>
                    <th>Requester</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>SLA</th>
                    <th>Provider</th>
                    <th>Error</th>
                    <th>Last event</th>
                    <th>Owner</th>
                    <th>Next action</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedTickets.map((ticket) => {
                    const customer = getCustomer(ticket)
                    const lastEventTime = getLastEventTime(ticket.id)
                    const selected = ticket.id === selectedTicketId

                    return (
                      <tr
                        key={ticket.id}
                        className={selected ? 'selected' : ''}
                        onClick={() => setSelectedTicketId(ticket.id)}
                      >
                        <td>
                          <button
                            type="button"
                            className="ticket-link"
                            aria-pressed={selected}
                          >
                            <strong>{ticket.externalId}</strong>
                            <span>{ticket.title}</span>
                          </button>
                        </td>
                        <td>{customer?.name ?? 'Unknown'}</td>
                        <td>{ticket.requesterName}</td>
                        <td>
                          <span className={`badge ${ticket.priority}`}>
                            {ticket.priority}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${ticket.status}`}>
                            {ticket.status}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${ticket.slaStatus}`}>
                            {ticket.slaStatus.replace('_', ' ')}
                          </span>
                        </td>
                        <td>
                          <span className="badge neutral">{ticket.provider}</span>
                        </td>
                        <td>
                          <span className="badge neutral">
                            {ticket.errorType.replace('_', ' ')}
                          </span>
                        </td>
                        <td>
                          {lastEventTime ? formatDate(lastEventTime) : 'No events'}
                        </td>
                        <td>{ticket.owner}</td>
                        <td>{ticket.nextAction}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {selectedTicket ? (
              <TicketWorkspace ticket={selectedTicket} />
            ) : null}
          </section>
        ) : (
          <section className="empty-panel" aria-labelledby="empty-title">
            <p className="eyebrow">{currentView.kicker}</p>
            <h3 id="empty-title">{currentView.label} view ready for MVP data</h3>
            <p>
              {tickets.length} tickets and {integrationEvents.length} log events
              seeded. Console rendering lands after the inbox and workspace.
            </p>
          </section>
        )}
      </section>
    </main>
  )
}

function TicketWorkspace({ ticket }: { ticket: Ticket }) {
  const customer = getCustomer(ticket)
  const integration = getIntegration(ticket)
  const failureEvents = getFailureEvents(ticket).slice(0, 4)
  const records = getLinkedRecords(ticket.id)
  const notes = getNotes(ticket.id)

  return (
    <section className="ticket-workspace" aria-label={`${ticket.externalId} workspace`}>
      <header className="ticket-header">
        <div>
          <p className="eyebrow">{ticket.externalId}</p>
          <h3>{ticket.title}</h3>
        </div>
        <div className="badge-row">
          <span className={`badge ${ticket.priority}`}>{ticket.priority}</span>
          <span className={`badge ${ticket.status}`}>{ticket.status}</span>
          <span className={`badge ${ticket.slaStatus}`}>
            {ticket.slaStatus.replace('_', ' ')}
          </span>
          <span className="badge neutral">{ticket.owner}</span>
        </div>
      </header>

      <section className="diagnosis-strip">
        <div>
          <p className="eyebrow">Likely cause</p>
          <strong>{ticket.diagnosis}</strong>
          <span>{ticket.confidence}</span>
        </div>
        <div>
          <p className="eyebrow">Blocker</p>
          <span>{ticket.blocker}</span>
        </div>
        <div>
          <p className="eyebrow">Next action</p>
          <span>{ticket.nextAction}</span>
        </div>
      </section>

      <div className="workspace-grid">
        <section className="panel">
          <p className="eyebrow">Customer context</p>
          <h4>{customer?.name ?? 'Unknown customer'}</h4>
          <dl>
            <div>
              <dt>Domain</dt>
              <dd>{customer?.domain ?? 'Unknown'}</dd>
            </div>
            <div>
              <dt>Plan</dt>
              <dd>{customer?.plan ?? 'Unknown'}</dd>
            </div>
            <div>
              <dt>Environment</dt>
              <dd>{customer?.environment ?? 'Unknown'}</dd>
            </div>
            <div>
              <dt>Requester</dt>
              <dd>
                {ticket.requesterName} · {ticket.requesterEmail}
              </dd>
            </div>
          </dl>
        </section>

        <section className="panel">
          <p className="eyebrow">Original customer message</p>
          <p>{ticket.customerMessage}</p>
        </section>

        <section className="panel">
          <p className="eyebrow">Integration status</p>
          <h4>{ticket.provider}</h4>
          <dl>
            <div>
              <dt>Status</dt>
              <dd>
                <span className={`badge ${integration?.status ?? 'neutral'}`}>
                  {integration?.status ?? 'unknown'}
                </span>
              </dd>
            </div>
            <div>
              <dt>Config</dt>
              <dd>{integration?.configSummary ?? 'No integration metadata.'}</dd>
            </div>
            <div>
              <dt>Last healthy</dt>
              <dd>
                {integration?.lastHealthyAt
                  ? formatDate(integration.lastHealthyAt)
                  : 'Unknown'}
              </dd>
            </div>
          </dl>
        </section>
      </div>

      <section className="panel">
        <p className="eyebrow">Failure evidence</p>
        <div className="evidence-list">
          {failureEvents.map((event) => (
            <article key={event.id} className="evidence-item">
              <span className={`badge ${event.errorType}`}>{event.statusCode}</span>
              <div>
                <strong>{event.eventType}</strong>
                <p>
                  {formatDate(event.occurredAt)} · {event.requestId} ·{' '}
                  {event.payloadSummary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="workspace-grid">
        <div className="panel">
          <p className="eyebrow">Linked Jira / GitHub records</p>
          <div className="record-list">
            {records.length > 0 ? (
              records.map((record) => (
                <article key={record.id} className="record-item">
                  <span className="badge neutral">{record.provider}</span>
                  <div>
                    <h4>
                      {record.externalId}: {record.title}
                    </h4>
                    <p>{record.summary}</p>
                    <span>{record.status}</span>
                  </div>
                </article>
              ))
            ) : (
              <p>No linked engineering records yet.</p>
            )}
          </div>
        </div>

        <div className="panel">
          <p className="eyebrow">Investigation notes</p>
          <div className="record-list">
            {notes.length > 0 ? (
              notes.map((note) => (
                <article key={note.id} className="record-item">
                  <span className="badge neutral">{note.type.replace('_', ' ')}</span>
                  <div>
                    <h4>{note.author}</h4>
                    <p>{note.body}</p>
                    <span>{formatDate(note.createdAt)}</span>
                  </div>
                </article>
              ))
            ) : (
              <p>No investigation notes yet.</p>
            )}
          </div>
        </div>
      </section>
    </section>
  )
}

export default App
