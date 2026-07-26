export type Customer = {
  id: string
  name: string
  domain: string
  plan: string
  environment: string
  owner: string
}

export type Ticket = {
  id: string
  source: 'Zendesk'
  externalId: string
  customerId: string
  requesterName: string
  requesterEmail: string
  title: string
  summary: string
  customerMessage: string
  priority: 'urgent' | 'high' | 'normal'
  status: 'open' | 'pending' | 'solved'
  slaStatus: 'breached' | 'at_risk' | 'healthy'
  provider: 'GitHub' | 'Jira' | 'Webhooks'
  errorType: 'auth_expired' | 'malformed_payload' | 'timeout' | 'rate_limited'
  diagnosis: string
  confidence: string
  owner: string
  blocker: string
  nextAction: string
  createdAt: string
  updatedAt: string
}

export type Integration = {
  id: string
  customerId: string
  provider: Ticket['provider']
  status: 'healthy' | 'degraded'
  configSummary: string
  lastHealthyAt: string
}

export type IntegrationEvent = {
  id: string
  ticketId: string
  customerId: string
  integrationId: string
  provider: Ticket['provider']
  eventType: string
  statusCode: number
  errorType: Ticket['errorType'] | 'none'
  requestId: string
  payloadSummary: string
  occurredAt: string
}

export type LinkedRecord = {
  id: string
  ticketId: string
  provider: 'Jira' | 'GitHub'
  externalId: string
  title: string
  status: string
  url: string
  summary: string
}

export type InvestigationNote = {
  id: string
  ticketId: string
  author: string
  type: 'diagnosis' | 'customer_update' | 'handoff'
  body: string
  createdAt: string
}

export const customers: Customer[] = [
  {
    id: 'acme',
    name: 'Acme Analytics',
    domain: 'acme.example',
    plan: 'Enterprise',
    environment: 'Production',
    owner: 'Maya Chen',
  },
  {
    id: 'northstar',
    name: 'Northstar Labs',
    domain: 'northstar.example',
    plan: 'Growth',
    environment: 'Sandbox',
    owner: 'Leo Patel',
  },
  {
    id: 'orbital',
    name: 'Orbital Retail',
    domain: 'orbital.example',
    plan: 'Enterprise',
    environment: 'Production',
    owner: 'Nina Brooks',
  },
]

export const tickets: Ticket[] = [
  {
    id: 'zd-1842',
    source: 'Zendesk',
    externalId: 'ZD-1842',
    customerId: 'acme',
    requesterName: 'Priya Shah',
    requesterEmail: 'priya@acme.example',
    title: 'GitHub issue sync stopped creating linked issues',
    summary:
      'Acme reports that GitHub issues no longer create linked records during their production sync.',
    customerMessage:
      'Our GitHub issue sync stopped creating linked issues this morning. Nothing changed on our side, and this is blocking support handoff for our enterprise accounts.',
    priority: 'urgent',
    status: 'open',
    slaStatus: 'breached',
    provider: 'GitHub',
    errorType: 'auth_expired',
    diagnosis: 'Expired GitHub OAuth token',
    confidence: 'High: repeated 401 responses after the last healthy sync.',
    owner: 'Sebastian Tommasi',
    blocker: 'Customer admin must reconnect GitHub before retrying sync.',
    nextAction: 'Ask an Acme admin to reconnect the GitHub integration.',
    createdAt: '2026-07-08T15:22:00Z',
    updatedAt: '2026-07-08T19:38:00Z',
  },
  {
    id: 'zd-1799',
    source: 'Zendesk',
    externalId: 'ZD-1799',
    customerId: 'acme',
    requesterName: 'Priya Shah',
    requesterEmail: 'priya@acme.example',
    title: 'GitHub sync intermittently returns unauthorized',
    summary:
      'Earlier Acme GitHub sync failures showed unauthorized responses until the integration was reconnected.',
    customerMessage:
      'We are seeing intermittent unauthorized errors from GitHub sync. A reconnect cleared it last time, but it has returned.',
    priority: 'high',
    status: 'solved',
    slaStatus: 'healthy',
    provider: 'GitHub',
    errorType: 'auth_expired',
    diagnosis: 'GitHub credential refresh failed',
    confidence: 'Medium: reconnect resolved the previous incident.',
    owner: 'Sebastian Tommasi',
    blocker: 'No active blocker; historical reference.',
    nextAction: 'Use as related history for new Acme GitHub auth failures.',
    createdAt: '2026-06-28T17:04:00Z',
    updatedAt: '2026-06-28T20:11:00Z',
  },
  {
    id: 'zd-1831',
    source: 'Zendesk',
    externalId: 'ZD-1831',
    customerId: 'northstar',
    requesterName: 'Evan Brooks',
    requesterEmail: 'evan@northstar.example',
    title: 'Webhook payload rejected after schema change',
    summary:
      'Northstar sandbox webhook payloads started failing validation after a custom field rename.',
    customerMessage:
      'Our sandbox webhooks are failing after we renamed a custom field in the payload.',
    priority: 'normal',
    status: 'pending',
    slaStatus: 'healthy',
    provider: 'Webhooks',
    errorType: 'malformed_payload',
    diagnosis: 'Payload schema mismatch',
    confidence: 'High: parser errors point to missing renamed field.',
    owner: 'Avery Stone',
    blocker: 'Waiting for customer to confirm new schema.',
    nextAction: 'Send corrected payload example to Northstar.',
    createdAt: '2026-07-07T16:41:00Z',
    updatedAt: '2026-07-08T17:25:00Z',
  },
  {
    id: 'zd-1827',
    source: 'Zendesk',
    externalId: 'ZD-1827',
    customerId: 'orbital',
    requesterName: 'Marcus Lee',
    requesterEmail: 'marcus@orbital.example',
    title: 'Jira export timing out for large project',
    summary:
      'Orbital production Jira export times out when exporting a large project with many linked epics.',
    customerMessage:
      'Our Jira export keeps timing out for our largest project. Smaller projects still export successfully.',
    priority: 'high',
    status: 'open',
    slaStatus: 'at_risk',
    provider: 'Jira',
    errorType: 'timeout',
    diagnosis: 'Large Jira project export exceeds request timeout',
    confidence: 'Medium: only large projects fail, and logs show timeout.',
    owner: 'Mina Kapoor',
    blocker: 'Need engineering guidance on export chunking limit.',
    nextAction: 'Collect project size and retry with smaller date range.',
    createdAt: '2026-07-06T18:12:00Z',
    updatedAt: '2026-07-08T18:03:00Z',
  },
  {
    id: 'zd-1814',
    source: 'Zendesk',
    externalId: 'ZD-1814',
    customerId: 'acme',
    requesterName: 'Priya Shah',
    requesterEmail: 'priya@acme.example',
    title: 'Rate limit warnings during nightly sync',
    summary:
      'Acme saw GitHub rate limit warnings during nightly sync, but retries completed successfully.',
    customerMessage:
      'Nightly GitHub sync shows rate limit warnings. It eventually completes, but we want to know if this needs action.',
    priority: 'normal',
    status: 'solved',
    slaStatus: 'healthy',
    provider: 'GitHub',
    errorType: 'rate_limited',
    diagnosis: 'GitHub rate limit warnings recovered through retry',
    confidence: 'High: final retry succeeded.',
    owner: 'Sebastian Tommasi',
    blocker: 'No current blocker.',
    nextAction: 'No customer action required unless warnings increase.',
    createdAt: '2026-07-02T09:30:00Z',
    updatedAt: '2026-07-02T12:15:00Z',
  },
]

export const integrations: Integration[] = [
  {
    id: 'int-acme-github',
    customerId: 'acme',
    provider: 'GitHub',
    status: 'degraded',
    configSummary: 'GitHub Cloud OAuth app, issue sync enabled for acme/backend.',
    lastHealthyAt: '2026-07-08T14:55:00Z',
  },
  {
    id: 'int-northstar-webhooks',
    customerId: 'northstar',
    provider: 'Webhooks',
    status: 'degraded',
    configSummary: 'Sandbox webhook endpoint with custom issue payload mapping.',
    lastHealthyAt: '2026-07-07T12:40:00Z',
  },
  {
    id: 'int-orbital-jira',
    customerId: 'orbital',
    provider: 'Jira',
    status: 'degraded',
    configSummary: 'Jira Cloud export for production workspace ORB.',
    lastHealthyAt: '2026-07-06T10:18:00Z',
  },
]

export const integrationEvents: IntegrationEvent[] = [
  {
    id: 'evt-9001',
    ticketId: 'zd-1842',
    customerId: 'acme',
    integrationId: 'int-acme-github',
    provider: 'GitHub',
    eventType: 'issue_sync.create_linked_issue',
    statusCode: 401,
    errorType: 'auth_expired',
    requestId: 'req_acme_7f91',
    payloadSummary: 'GitHub API rejected issue creation: bad credentials.',
    occurredAt: '2026-07-08T19:35:14Z',
  },
  {
    id: 'evt-9002',
    ticketId: 'zd-1842',
    customerId: 'acme',
    integrationId: 'int-acme-github',
    provider: 'GitHub',
    eventType: 'issue_sync.create_linked_issue',
    statusCode: 401,
    errorType: 'auth_expired',
    requestId: 'req_acme_7f62',
    payloadSummary: 'Retry failed with unauthorized response from GitHub.',
    occurredAt: '2026-07-08T19:22:47Z',
  },
  {
    id: 'evt-9003',
    ticketId: 'zd-1842',
    customerId: 'acme',
    integrationId: 'int-acme-github',
    provider: 'GitHub',
    eventType: 'issue_sync.fetch_repository',
    statusCode: 401,
    errorType: 'auth_expired',
    requestId: 'req_acme_7f18',
    payloadSummary: 'Repository lookup failed before linked issue creation.',
    occurredAt: '2026-07-08T18:57:06Z',
  },
  {
    id: 'evt-9004',
    ticketId: 'zd-1842',
    customerId: 'acme',
    integrationId: 'int-acme-github',
    provider: 'GitHub',
    eventType: 'issue_sync.create_linked_issue',
    statusCode: 401,
    errorType: 'auth_expired',
    requestId: 'req_acme_7ed4',
    payloadSummary: 'First failed linked issue create after last healthy sync.',
    occurredAt: '2026-07-08T15:03:22Z',
  },
  {
    id: 'evt-8995',
    ticketId: 'zd-1799',
    customerId: 'acme',
    integrationId: 'int-acme-github',
    provider: 'GitHub',
    eventType: 'issue_sync.fetch_repository',
    statusCode: 401,
    errorType: 'auth_expired',
    requestId: 'req_acme_6c20',
    payloadSummary: 'Historical unauthorized response before reconnect.',
    occurredAt: '2026-06-28T18:40:12Z',
  },
  {
    id: 'evt-8996',
    ticketId: 'zd-1799',
    customerId: 'acme',
    integrationId: 'int-acme-github',
    provider: 'GitHub',
    eventType: 'issue_sync.create_linked_issue',
    statusCode: 401,
    errorType: 'auth_expired',
    requestId: 'req_acme_6c51',
    payloadSummary: 'Historical linked issue create failed before reconnect.',
    occurredAt: '2026-06-28T18:45:51Z',
  },
  {
    id: 'evt-8980',
    ticketId: 'zd-1831',
    customerId: 'northstar',
    integrationId: 'int-northstar-webhooks',
    provider: 'Webhooks',
    eventType: 'webhook.receive',
    statusCode: 400,
    errorType: 'malformed_payload',
    requestId: 'req_ns_45aa',
    payloadSummary: 'Missing required field `issue.external_id`.',
    occurredAt: '2026-07-08T16:54:33Z',
  },
  {
    id: 'evt-8981',
    ticketId: 'zd-1831',
    customerId: 'northstar',
    integrationId: 'int-northstar-webhooks',
    provider: 'Webhooks',
    eventType: 'webhook.receive',
    statusCode: 400,
    errorType: 'malformed_payload',
    requestId: 'req_ns_45b8',
    payloadSummary: 'Payload included renamed field `externalIssueId`.',
    occurredAt: '2026-07-08T17:12:40Z',
  },
  {
    id: 'evt-8972',
    ticketId: 'zd-1827',
    customerId: 'orbital',
    integrationId: 'int-orbital-jira',
    provider: 'Jira',
    eventType: 'jira.export_project',
    statusCode: 504,
    errorType: 'timeout',
    requestId: 'req_orb_22c1',
    payloadSummary: 'Project export exceeded 30 second upstream timeout.',
    occurredAt: '2026-07-08T17:44:19Z',
  },
  {
    id: 'evt-8973',
    ticketId: 'zd-1827',
    customerId: 'orbital',
    integrationId: 'int-orbital-jira',
    provider: 'Jira',
    eventType: 'jira.export_project',
    statusCode: 504,
    errorType: 'timeout',
    requestId: 'req_orb_22f0',
    payloadSummary: 'Retry timed out while exporting linked epics.',
    occurredAt: '2026-07-08T18:00:02Z',
  },
  {
    id: 'evt-8961',
    ticketId: 'zd-1814',
    customerId: 'acme',
    integrationId: 'int-acme-github',
    provider: 'GitHub',
    eventType: 'issue_sync.nightly',
    statusCode: 429,
    errorType: 'rate_limited',
    requestId: 'req_acme_6fc8',
    payloadSummary: 'GitHub secondary rate limit warning; retry scheduled.',
    occurredAt: '2026-07-02T09:48:07Z',
  },
  {
    id: 'evt-8962',
    ticketId: 'zd-1814',
    customerId: 'acme',
    integrationId: 'int-acme-github',
    provider: 'GitHub',
    eventType: 'issue_sync.nightly',
    statusCode: 200,
    errorType: 'none',
    requestId: 'req_acme_6ffd',
    payloadSummary: 'Nightly sync completed after retry.',
    occurredAt: '2026-07-02T10:04:56Z',
  },
  {
    id: 'evt-8958',
    ticketId: 'zd-1842',
    customerId: 'acme',
    integrationId: 'int-acme-github',
    provider: 'GitHub',
    eventType: 'issue_sync.health_check',
    statusCode: 200,
    errorType: 'none',
    requestId: 'req_acme_7d90',
    payloadSummary: 'Last healthy GitHub credential check before failures.',
    occurredAt: '2026-07-08T14:55:00Z',
  },
]

export const linkedRecords: LinkedRecord[] = [
  {
    id: 'link-ce-2147',
    ticketId: 'zd-1842',
    provider: 'Jira',
    externalId: 'CE-2147',
    title: 'GitHub OAuth refresh can fail silently after token expiry',
    status: 'In Progress',
    url: 'https://jira.example/browse/CE-2147',
    summary:
      'Engineering is tracking a clearer reconnect-required state when GitHub token refresh fails.',
  },
  {
    id: 'link-gh-88',
    ticketId: 'zd-1842',
    provider: 'GitHub',
    externalId: 'relay/relay#88',
    title: 'Handle expired GitHub tokens in issue sync',
    status: 'Open',
    url: 'https://github.example/relay/relay/issues/88',
    summary:
      'Issue captures the backend failure mode for expired GitHub credentials.',
  },
  {
    id: 'link-gh-91',
    ticketId: 'zd-1842',
    provider: 'GitHub',
    externalId: 'relay/relay#91',
    title: 'Surface reconnect required state for GitHub',
    status: 'Draft',
    url: 'https://github.example/relay/relay/pull/91',
    summary:
      'Draft PR adds user-visible reconnect guidance for GitHub integrations.',
  },
]

export const investigationNotes: InvestigationNote[] = [
  {
    id: 'note-3001',
    ticketId: 'zd-1842',
    author: 'Sebastian Tommasi',
    type: 'diagnosis',
    body: 'Repeated 401 responses started after the last healthy sync, which points to an expired GitHub OAuth token rather than a payload or repository mapping issue.',
    createdAt: '2026-07-08T19:40:00Z',
  },
  {
    id: 'note-3002',
    ticketId: 'zd-1842',
    author: 'Sebastian Tommasi',
    type: 'customer_update',
    body: 'Ask an Acme admin to reconnect the GitHub integration, then retry the failed linked issue sync.',
    createdAt: '2026-07-08T19:45:00Z',
  },
  {
    id: 'note-3003',
    ticketId: 'zd-1842',
    author: 'Sebastian Tommasi',
    type: 'handoff',
    body: 'If reconnect fails, escalate with request IDs req_acme_7f91, req_acme_7f62, and Jira CE-2147.',
    createdAt: '2026-07-08T19:50:00Z',
  },
]
