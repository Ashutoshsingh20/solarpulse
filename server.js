import express from 'express';
import cors from 'cors';
import fs from 'fs';
import { nanoid } from 'nanoid';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, 'data', 'db.json');

const seed = { assets: [], tickets: [], energyLogs: [] };
fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
if (!fs.existsSync(DATA_PATH)) fs.writeFileSync(DATA_PATH, JSON.stringify(seed, null, 2));

const readDb = () => JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'));
const writeDb = (data) => fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (_req, res) => res.json({ ok: true, service: process.env.APP_NAME || 'Ops Dashboard', time: new Date().toISOString() }));
app.get('/api/assets', (_req, res) => res.json(readDb().assets));
app.post('/api/assets', (req, res) => {
  const db = readDb();
  const asset = { id: nanoid(8), ...req.body };
  db.assets.push(asset);
  writeDb(db);
  res.status(201).json(asset);
});
app.get('/api/tickets', (_req, res) => res.json(readDb().tickets));
app.post('/api/tickets', (req, res) => {
  const db = readDb();
  const ticket = { id: nanoid(8), status: 'open', ...req.body, createdAt: new Date().toISOString() };
  db.tickets.push(ticket);
  writeDb(db);
  res.status(201).json(ticket);
});
app.post('/api/tickets/:id/close', (req, res) => {
  const db = readDb();
  const ticket = db.tickets.find(t => t.id === req.params.id);
  if (!ticket) return res.status(404).json({ error: 'not found' });
  ticket.status = 'closed';
  ticket.closedAt = new Date().toISOString();
  writeDb(db);
  res.json(ticket);
});
app.get('/api/energy-logs', (_req, res) => res.json(readDb().energyLogs));
app.post('/api/energy-logs', (req, res) => {
  const db = readDb();
  const log = { id: nanoid(8), ...req.body, recordedAt: new Date().toISOString() };
  db.energyLogs.push(log);
  writeDb(db);
  res.status(201).json(log);
});
app.get('/api/dashboard', (_req, res) => {
  const db = readDb();
  res.json({
    assets: db.assets.length,
    tickets: db.tickets.length,
    openTickets: db.tickets.filter(t => t.status !== 'closed').length,
    energyLogs: db.energyLogs.length,
  });
});

app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    return res.sendFile(path.join(__dirname, 'public', 'index.html'));
  }
  return next();
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Ops dashboard ready on http://localhost:${port}`));
