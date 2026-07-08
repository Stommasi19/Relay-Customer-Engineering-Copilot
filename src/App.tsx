import { useMemo, useState } from 'react'
import {
  customers,
  integrationEvents,
  integrations,
  investigationNotes,
  linkedRecords,
  tickets,
  type Customer,
  type IntegrationEvent,
  type Ticket,
} from './data'

type View = 'accounts' | 'integrations' | 'logs'
type ErrorFilter = 'all' | Ticket['errorType'] | 'none'

const views: Array<{ id: View; label: string; kicker: string }> = [
  {
    id: 'accounts',
    label: 'Accounts',
    kicker: 'Investigation workspace',
  },
  {
    id: 'integrations',
    label: 'Integrations',
    kicker: 'Provider health by account',
  },
  {
    id: 'logs',
    label: 'Logs',
    kicker: 'Filtered event evidence',
  },
]

const priorityRank: Record<Ticket['priority'], number> = {
  urgent: 0,
  high: 1,
  normal: 2,
}

function sortTickets(items: Ticket[]) {
  return [...items].sort((a, b) => {
    const priorityDelta = priorityRank[a.priority] - priorityRank[b.priority]

    if (priorityDelta !== 0) {
      return priorityDelta
    }

    return Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
  })
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value))
}

function getCustomerTickets(customerId: string) {
  return sortTickets(tickets.filter((ticket) => ticket.customerId === customerId))
}

function getTicketEvents(ticket: Ticket) {
  const directEvents = integrationEvents.filter((event) => event.ticketId === ticket.id)
  const events =
    directEvents.length >= 3
      ? directEvents
      : integrationEvents.filter(
          (event) =>
            event.customerId === ticket.customerId &&
            event.provider === ticket.provider,
        )

  return [...events].sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt))
}

function getAccountEvents(customerId: string) {
  return integrationEvents
    .filter((event) => event.customerId === customerId)
    .sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt))
}

function getErrorTypes(customerId: string): ErrorFilter[] {
  return [
    'all',
    ...Array.from(
      new Set(getAccountEvents(customerId).map((event) => event.errorType)),
    ),
  ]
}

function getTicketNotes(ticketId: string) {
  return investigationNotes
    .filter((note) => note.ticketId === ticketId)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
}

function getTicketRecords(ticketId: string) {
  return linkedRecords.filter((record) => record.ticketId === ticketId)
}

function getRelatedTickets(ticket: Ticket) {
  return tickets
    .filter((candidate) => candidate.id !== ticket.id)
    .map((candidate) => {
      const sameCustomer = candidate.customerId === ticket.customerId
      const sameProvider = candidate.provider === ticket.provider
      const sameError = candidate.errorType === ticket.errorType
      let score = 0

      if (sameCustomer && sameProvider && sameError) {
        score = 4
      } else if (sameCustomer && sameProvider) {
        score = 3
      } else if (sameProvider && sameError) {
        score = 2
      } else if (sameCustomer) {
        score = 1
      }

      return { ticket: candidate, score }
    })
    .filter((match) => match.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        Date.parse(b.ticket.updatedAt) - Date.parse(a.ticket.updatedAt),
    )
    .slice(0, 3)
    .map((match) => match.ticket)
}

function getCustomerById(customerId: string) {
  return customers.find((customer) => customer.id === customerId)
}

function getTicketById(ticketId: string) {
  return tickets.find((ticket) => ticket.id === ticketId)
}

function uniqueValues<T>(values: T[]) {
  return Array.from(new Set(values))
}

function App() {
  const [activeView, setActiveView] = useState<View>('accounts')
  const [selectedCustomerId, setSelectedCustomerId] = useState('acme')
  const [selectedTicketId, setSelectedTicketId] = useState('zd-1842')
  const [errorFilter, setErrorFilter] = useState<ErrorFilter>('all')
  const currentView = views.find((view) => view.id === activeView)!

  const selectedCustomer =
    customers.find((customer) => customer.id === selectedCustomerId) ?? customers[0]

  const selectedTicket =
    tickets.find((ticket) => ticket.id === selectedTicketId) ??
    getCustomerTickets(selectedCustomer.id)[0]

  const selectCustomer = (customerId: string) => {
    const nextTicket = getCustomerTickets(customerId)[0]
    setSelectedCustomerId(customerId)
    setSelectedTicketId(nextTicket.id)
    setErrorFilter('all')
  }

  const openTicket = (ticketId: string) => {
    const ticket = getTicketById(ticketId)

    if (!ticket) {
      return
    }

    setSelectedCustomerId(ticket.customerId)
    setSelectedTicketId(ticket.id)
    setActiveView('accounts')
  }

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
          <span className="status-pill">Account investigation flow</span>
        </header>

        {activeView === 'accounts' ? (
          <AccountWorkspace
            selectedCustomer={selectedCustomer}
            selectedTicket={selectedTicket}
            selectedCustomerId={selectedCustomerId}
            selectedTicketId={selectedTicket.id}
            errorFilter={errorFilter}
            onSelectCustomer={selectCustomer}
            onSelectTicket={setSelectedTicketId}
            onSelectError={setErrorFilter}
          />
        ) : null}

        {activeView === 'integrations' ? (
          <IntegrationsView
            selectedCustomerId={selectedCustomerId}
            onSelectCustomer={selectCustomer}
          />
        ) : null}

        {activeView === 'logs' ? <LogsView onSelectTicket={openTicket} /> : null}
      </section>
    </main>
  )
}

function AccountWorkspace({
  selectedCustomer,
  selectedTicket,
  selectedCustomerId,
  selectedTicketId,
  errorFilter,
  onSelectCustomer,
  onSelectTicket,
  onSelectError,
}: {
  selectedCustomer: Customer
  selectedTicket: Ticket
  selectedCustomerId: string
  selectedTicketId: string
  errorFilter: ErrorFilter
  onSelectCustomer: (customerId: string) => void
  onSelectTicket: (ticketId: string) => void
  onSelectError: (error: ErrorFilter) => void
}) {
  const customerTickets = getCustomerTickets(selectedCustomer.id)
  const ticketEvents = getTicketEvents(selectedTicket).filter(
    (event) => errorFilter === 'all' || event.errorType === errorFilter,
  )
  const accountEvents = getAccountEvents(selectedCustomer.id)
  const records = getTicketRecords(selectedTicket.id)
  const notes = getTicketNotes(selectedTicket.id)
  const relatedTickets = getRelatedTickets(selectedTicket)
  const accountIntegrations = integrations.filter(
    (integration) => integration.customerId === selectedCustomer.id,
  )

  return (
    <div className="account-layout">
      <aside className="account-rail" aria-label="Accounts">
        {customers.map((customer) => {
          const customerTickets = getCustomerTickets(customer.id)
          const degraded = integrations.filter(
            (integration) =>
              integration.customerId === customer.id && integration.status === 'degraded',
          ).length
          const latestEvent = getAccountEvents(customer.id)[0]
          const selected = customer.id === selectedCustomerId

          return (
            <button
              key={customer.id}
              type="button"
              className={selected ? 'account-card selected' : 'account-card'}
              onClick={() => onSelectCustomer(customer.id)}
            >
              <span className="eyebrow">{customer.environment}</span>
              <strong>{customer.name}</strong>
              <span>{customer.plan}</span>
              <span>
                {customerTickets.length} tickets · {degraded} degraded
              </span>
              <small>
                Latest: {latestEvent ? latestEvent.errorType.replace('_', ' ') : 'none'}
              </small>
            </button>
          )
        })}
      </aside>

      <section className="investigation-stack">
        <section className="account-summary">
          <div>
            <p className="eyebrow">Selected account</p>
            <h3>{selectedCustomer.name}</h3>
            <p>
              {selectedCustomer.domain} · {selectedCustomer.plan} ·{' '}
              {selectedCustomer.environment}
            </p>
          </div>
          <div className="summary-metrics">
            <Metric label="Open tickets" value={String(customerTickets.length)} />
            <Metric
              label="Events"
              value={String(accountEvents.length)}
            />
            <Metric
              label="Integrations"
              value={String(accountIntegrations.length)}
            />
          </div>
        </section>

        <section className="issue-picker">
          <div className="section-heading">
            <p className="eyebrow">Customer tasks</p>
            <h3>Pick the issue to investigate</h3>
          </div>
          <div className="issue-list">
            {customerTickets.map((ticket) => (
              <button
                key={ticket.id}
                type="button"
                className={ticket.id === selectedTicketId ? 'issue-card selected' : 'issue-card'}
                onClick={() => onSelectTicket(ticket.id)}
              >
                <span className="badge neutral">{ticket.externalId}</span>
                <strong>{ticket.title}</strong>
                <span>
                  {ticket.provider} · {ticket.errorType.replace('_', ' ')}
                </span>
                <small>{ticket.nextAction}</small>
              </button>
            ))}
          </div>
        </section>

        <section className="error-type-strip" aria-label="Error types">
          {getErrorTypes(selectedCustomer.id).map((error) => (
            <button
              key={error}
              type="button"
              className={error === errorFilter ? 'error-type active' : 'error-type'}
              onClick={() => onSelectError(error)}
            >
              {error === 'all' ? 'All errors' : error.replace('_', ' ')}
            </button>
          ))}
        </section>

        <section className="investigation-workspace">
          <header className="ticket-header">
            <div>
              <p className="eyebrow">{selectedTicket.externalId}</p>
              <h3>{selectedTicket.title}</h3>
            </div>
            <div className="badge-row">
              <span className={`badge ${selectedTicket.priority}`}>
                {selectedTicket.priority}
              </span>
              <span className={`badge ${selectedTicket.status}`}>
                {selectedTicket.status}
              </span>
              <span className={`badge ${selectedTicket.slaStatus}`}>
                {selectedTicket.slaStatus.replace('_', ' ')}
              </span>
            </div>
          </header>

          <section className="diagnosis-strip">
            <div>
              <p className="eyebrow">Likely cause</p>
              <strong>{selectedTicket.diagnosis}</strong>
              <span>{selectedTicket.confidence}</span>
            </div>
            <div>
              <p className="eyebrow">Blocker</p>
              <span>{selectedTicket.blocker}</span>
            </div>
            <div>
              <p className="eyebrow">Next action</p>
              <span>{selectedTicket.nextAction}</span>
            </div>
          </section>

          <section className="source-board">
            <SourcePanel title="Zendesk" label="Customer report">
              <p>{selectedTicket.customerMessage}</p>
              <dl>
                <div>
                  <dt>Requester</dt>
                  <dd>
                    {selectedTicket.requesterName} · {selectedTicket.requesterEmail}
                  </dd>
                </div>
                <div>
                  <dt>Owner</dt>
                  <dd>{selectedTicket.owner}</dd>
                </div>
              </dl>
            </SourcePanel>

            <SourcePanel title="Logs" label="Failure evidence">
              <EvidenceList events={ticketEvents} />
            </SourcePanel>

            <SourcePanel title="Jira / GitHub" label="Engineering context">
              <RecordList records={records} />
            </SourcePanel>

            <SourcePanel title="Notes" label="Support handoff">
              <NoteList notes={notes} />
            </SourcePanel>
          </section>

          <section className="panel">
            <p className="eyebrow">Related history</p>
            <div className="related-grid">
              {relatedTickets.length > 0 ? (
                relatedTickets.map((ticket) => (
                  <button
                    key={ticket.id}
                    type="button"
                    className="related-ticket"
                    onClick={() => onSelectTicket(ticket.id)}
                  >
                    <span className="badge neutral">{ticket.externalId}</span>
                    <strong>{ticket.title}</strong>
                    <span>
                      {ticket.provider} · {ticket.errorType.replace('_', ' ')}
                    </span>
                  </button>
                ))
              ) : (
                <p>No related tickets yet.</p>
              )}
            </div>
          </section>
        </section>
      </section>
    </div>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function SourcePanel({
  title,
  label,
  children,
}: {
  title: string
  label: string
  children: React.ReactNode
}) {
  return (
    <article className="source-panel">
      <p className="eyebrow">{label}</p>
      <h4>{title}</h4>
      {children}
    </article>
  )
}

function EvidenceList({ events }: { events: IntegrationEvent[] }) {
  if (events.length === 0) {
    return <p>No matching events for this error type.</p>
  }

  return (
    <div className="evidence-list">
      {events.slice(0, 5).map((event) => (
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
  )
}

function RecordList({ records }: { records: typeof linkedRecords }) {
  if (records.length === 0) {
    return <p>No linked engineering records yet.</p>
  }

  return (
    <div className="record-list">
      {records.map((record) => (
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
      ))}
    </div>
  )
}

function NoteList({ notes }: { notes: typeof investigationNotes }) {
  if (notes.length === 0) {
    return <p>No investigation notes yet.</p>
  }

  return (
    <div className="record-list">
      {notes.map((note) => (
        <article key={note.id} className="record-item">
          <span className="badge neutral">{note.type.replace('_', ' ')}</span>
          <div>
            <h4>{note.author}</h4>
            <p>{note.body}</p>
            <span>{formatDate(note.createdAt)}</span>
          </div>
        </article>
      ))}
    </div>
  )
}

function IntegrationsView({
  selectedCustomerId,
  onSelectCustomer,
}: {
  selectedCustomerId: string
  onSelectCustomer: (customerId: string) => void
}) {
  return (
    <section className="integration-view">
      {customers.map((customer) => {
        const customerIntegrations = integrations.filter(
          (integration) => integration.customerId === customer.id,
        )
        const customerEvents = getAccountEvents(customer.id).filter(
          (event) => event.errorType !== 'none',
        )

        return (
          <article
            key={customer.id}
            className={
              customer.id === selectedCustomerId
                ? 'integration-account selected'
                : 'integration-account'
            }
          >
            <header>
              <div>
                <p className="eyebrow">{customer.environment}</p>
                <h3>{customer.name}</h3>
              </div>
              <button type="button" onClick={() => onSelectCustomer(customer.id)}>
                Open account
              </button>
            </header>

            <div className="integration-grid">
              {customerIntegrations.map((integration) => (
                <div key={integration.id} className="integration-card">
                  <span className={`badge ${integration.status}`}>
                    {integration.status}
                  </span>
                  <h4>{integration.provider}</h4>
                  <p>{integration.configSummary}</p>
                  <small>Last healthy {formatDate(integration.lastHealthyAt)}</small>
                </div>
              ))}
            </div>

            <div className="error-summary">
              {uniqueValues(customerEvents.map((event) => event.errorType)).map((error) => (
                <span key={error} className={`badge ${error}`}>
                  {error.replace('_', ' ')}
                </span>
              ))}
            </div>
          </article>
        )
      })}
    </section>
  )
}

function LogsView({
  onSelectTicket,
}: {
  onSelectTicket: (ticketId: string) => void
}) {
  const [customerId, setCustomerId] = useState('')
  const [provider, setProvider] = useState('')
  const [errorType, setErrorType] = useState('')

  const events = useMemo(() => {
    return integrationEvents
      .filter((event) => {
        return (
          (!customerId || event.customerId === customerId) &&
          (!provider || event.provider === provider) &&
          (!errorType || event.errorType === errorType)
        )
      })
      .sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt))
  }, [customerId, provider, errorType])

  return (
    <section className="logs-view">
      <div className="filter-bar">
        <label>
          Account
          <select value={customerId} onChange={(event) => setCustomerId(event.target.value)}>
            <option value="">All</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Integration
          <select value={provider} onChange={(event) => setProvider(event.target.value)}>
            <option value="">All</option>
            {uniqueValues(integrationEvents.map((event) => event.provider)).map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>

        <label>
          Error type
          <select value={errorType} onChange={(event) => setErrorType(event.target.value)}>
            <option value="">All</option>
            {uniqueValues(integrationEvents.map((event) => event.errorType)).map((value) => (
              <option key={value} value={value}>
                {value.replace('_', ' ')}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="event-card-list">
        {events.map((event) => {
          const customer = getCustomerById(event.customerId)
          const ticket = getTicketById(event.ticketId)

          return (
            <button
              key={event.id}
              type="button"
              className="event-card"
              onClick={() => onSelectTicket(event.ticketId)}
            >
              <span className={`badge ${event.errorType}`}>{event.statusCode}</span>
              <div>
                <strong>{event.eventType}</strong>
                <span>
                  {customer?.name ?? 'Unknown'} · {event.provider} ·{' '}
                  {formatDate(event.occurredAt)}
                </span>
                <p>{event.payloadSummary}</p>
                <small>{ticket?.externalId ?? event.ticketId}</small>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default App
