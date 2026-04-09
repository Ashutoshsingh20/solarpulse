# SolarPulse

Repository: https://github.com/Ashutoshsingh20/solarpulse

An operations dashboard scaffolded by HourlyTrendingAppFactory. It ships with a Node/Express API, JSON file persistence, and a responsive static frontend for monitoring assets, tickets, and energy usage.

## What this app includes
- Real-time dashboard counters for assets, tickets, open tickets, and energy logs
- CRUD-style flows for assets, tickets, and energy entries
- Ticket close endpoint to support status transitions
- Local JSON datastore with zero setup database
- Mobile-friendly UI served directly from the Express backend

## Tech stack
- Node.js + Express
- Vanilla JavaScript frontend (no build step required)
- JSON file storage at `data/db.json`

## Project structure
- `server.js`: API routes and static file hosting
- `public/index.html`: main dashboard markup
- `public/style.css`: styling and layout
- `public/main.js`: client-side data fetching + form handlers
- `data/db.json`: local persistence file

## Getting started
### Prerequisites
- Node.js 18+ and npm

### Install dependencies
~~~bash
npm install
~~~

### Run the app
~~~bash
npm start
~~~

Then open `http://localhost:4000`.

## API reference
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Service health and timestamp |
| GET | `/api/dashboard` | Aggregate dashboard counters |
| GET | `/api/assets` | List assets |
| POST | `/api/assets` | Create asset |
| GET | `/api/tickets` | List tickets |
| POST | `/api/tickets` | Create ticket |
| POST | `/api/tickets/:id/close` | Mark ticket closed |
| GET | `/api/energy-logs` | List energy logs |
| POST | `/api/energy-logs` | Create energy log |

## Example requests
~~~bash
curl -s http://localhost:4000/api/dashboard
curl -s -X POST http://localhost:4000/api/assets \
  -H "Content-Type: application/json" \
  -d '{"name":"Pump A","type":"Pump","location":"Plant 1"}'
~~~

## Deployment notes
- This app can run on any Node host (Render, Railway, Fly.io, VPS, etc.).
- Use `PORT` environment variable in production.
- Persist `data/db.json` on durable storage if you need data retention.

## Next improvements
- Add authentication and role-based access
- Add pagination + filtering on list endpoints
- Replace JSON file storage with PostgreSQL
- Add tests for API routes
