# Relay Customer Engineering Copilot

Relay is a support-ticket workspace for customer engineering teams.

It helps technical support engineers, solutions engineers, and implementation engineers investigate customer issues without jumping between tickets, logs, Jira, GitHub, docs, and internal notes.

## The Product

Relay starts from the support engineer's daily work: tickets.

Each ticket opens into a focused workspace with the context needed to understand what is happening:

- Customer and environment details.
- Linked Jira issues, GitHub issues, and pull requests.
- Integration events and API failures.
- Investigation notes.
- Current blocker, owner, and next action.

The first goal is not to build another AI chatbot. Relay is meant to be useful as support infrastructure first. Agents can connect to Relay through MCP later, but the product itself should help a human support engineer do the work clearly.

## Who It Is For

- Technical Support Engineers debugging customer-reported issues.
- Implementation Engineers configuring and validating customer integrations.
- Solutions Engineers explaining integration behavior and product gaps.
- Customer Engineering teams that need reusable context across tickets.

## What Relay Helps Answer

- What is this customer reporting?
- What systems are involved?
- Has this happened before?
- Are there related Jira or GitHub records?
- Did an integration fail because of auth, permissions, rate limits, malformed data, or configuration?
- What should the support engineer do next?

## First Demo

The first demo will use fake seeded tickets and mock integration data.

Someone should be able to open Relay, click a ticket, and understand the product in under a minute:

1. View a support-ticket inbox.
2. Open a ticket workspace.
3. See linked customer, integration, Jira, GitHub, and event context.
4. Inspect failures from a debugging console.
5. View MCP setup instructions for connecting external agents.

## Current Status

Relay is in the product and system design phase.

The current architecture notes live in [docs/architecture.md](docs/architecture.md).
