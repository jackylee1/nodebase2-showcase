# Nodebase2 — Workflow Automation Learning Project

A TypeScript and Next.js learning project exploring the architecture of a workflow automation application, following [Code With Antonio’s Nodebase tutorial](https://github.com/code-with-antonio/nodebase). The private working project is an early prototype, not a production service. This public showcase presents selected, reviewed excerpts and notes on the implementation.

## Architecture

The repository separates the application interface, API layer, asynchronous execution, and persistence:

```mermaid
flowchart LR
  UI[Next.js dashboard] --> API[tRPC application router]
  API --> DB[Prisma workflow model]
  API --> EVENT[Inngest event queue]
  EVENT --> JOB[Background AI task]
  JOB --> G[Google Gemini]
  JOB --> O[OpenAI]
  JOB --> A[Anthropic]
```

The diagram describes the inspected source structure. It is not a claim that the entire workflow is deployed, production-ready, or tested end to end.

| Layer | Implementation explored |
| --- | --- |
| Frontend | Next.js, React, TypeScript, reusable sidebar components |
| API | tRPC procedures for listing workflows and dispatching background work |
| Asynchronous work | Inngest event-triggered functions and named execution steps |
| Model integration | AI SDK provider clients for Google, OpenAI, and Anthropic |
| Persistence | Prisma and PostgreSQL; an initial Workflow model |

## Selected code examples

| Code | What it demonstrates |
| --- | --- |
| [Workflow navigation](examples/workflow-navigation.tsx) | Grouped dashboard routes, active-path state, collapsible navigation |
| [AI background job](examples/ai-background-job.ts) | An event-triggered prototype that experiments with named, sequential calls to three model providers using the AI SDK |
| [Workflow data model](examples/workflow-model.prisma) | The initial persisted workflow entity, with an ID and name |

The examples are adapted from actual project code. They rely on their original application dependencies, and are not a standalone runnable package. The AI job uses an intentionally simple test prompt; no API calls were made to validate this showcase.

## Development milestones

- Set up a TypeScript and Next.js application.
- Worked on theme, navigation and layout styling.
- Integrated background-job infrastructure and a Prisma-backed data layer.
- Explored multiple AI provider SDKs using a small background-job prototype.
- Investigated Sentry setup and dependency differences between Intel and Apple Silicon Macs.

## What I am exploring next

I am interested in how a visual workflow interface, asynchronous execution, provider integration, and persisted state fit together. The next steps are to strengthen per-user authorization and data isolation, implement durable workflow execution state and error handling, and build a real end-to-end demonstration with tests. These are development goals, not claims of completed functionality.

## Project scope and attribution

This showcase is intentionally limited to documentation and selected code. Private configuration, credentials, real user data, runtime logs, payment/authentication implementation, and the original repository’s commit history are excluded. It is based on Code With Antonio’s Nodebase tutorial; credit for the tutorial and its original implementation belongs to Code With Antonio.
