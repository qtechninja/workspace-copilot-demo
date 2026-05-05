# MVP Plan: Workspace Copilot Demo

## Description
A Slack-style chat interface where users ask plain-English questions about mock Airtable/Sheets business data, powered by Claude, with source attribution, audit logging, and answer feedback.

## Tech Stack
- **frontend**: React + Vite + Tailwind CSS
- **backend**: Node.js + Express
- **database**: SQLite (better-sqlite3)
- **testing**: Playwright

## Features
1. Natural language query chat — ask questions like 'What deals are stuck in pipeline 14+ days?' and get accurate answers pulled from mock Airtable/Sheets data
2. Claude-powered schema-aware Q&A — auto-discovers field names from mock data sources and generates precise answers with inline result tables
3. Source attribution — every answer includes a clickable reference back to the exact source table, field, and rows used to compute the answer
4. Audit log dashboard — admin page listing every query with question, data sources hit, answer, latency, and running daily Claude token cost
5. Answer feedback loop — one-click 'correct' or 'wrong' rating on any response to demonstrate the accuracy-tuning workflow

## Pages
- Chat
- Admin

## API Endpoints
- POST /api/query — accepts NL question, returns answer + source citations + token usage
- GET /api/audit — paginated query history with latency, token cost, and feedback
- PATCH /api/audit/:id/feedback — mark answer as correct or wrong
- GET /api/stats — daily token spend, total queries, accuracy rate from feedback
- GET /api/schema — lists all mock data sources with auto-discovered field schemas

## Data Models
### QueryLog
Fields: id, question, dataSourcesHit, answerText, sourceLinks, latencyMs, inputTokens, outputTokens, tokenCostUsd, feedback, createdAt

### MockDataSource
Fields: id, sourceType, sourceName, tableName, schemaJson, recordsJson, createdAt
