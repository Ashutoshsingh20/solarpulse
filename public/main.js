const $ = (s) => document.querySelector(s);
const api = (p, opt = {}) => fetch(p, { headers: { 'Content-Type': 'application/json' }, ...opt }).then(r => r.json());

async function refresh() {
  const [health, metrics, assets, tickets, energy] = await Promise.all([
    api('/api/health'),
    api('/api/dashboard'),
    api('/api/assets'),
    api('/api/tickets'),
    api('/api/energy-logs')
  ]);
  $('#health').textContent = `online · ${new Date(health.time).toLocaleTimeString()}`;
  $('#metrics').innerHTML = '';
  const addMetric = (label, value) => {
    const div = document.createElement('div');
    div.className = 'metric';
    div.innerHTML = `<div class="label">${label}</div><div class="value">${value}</div>`;
    $('#metrics').append(div);
  };
  addMetric('Assets', metrics.assets);
  addMetric('Tickets', metrics.tickets);
  addMetric('Open Tickets', metrics.openTickets);
  addMetric('Energy Logs', metrics.energyLogs);
  const renderList = (id, arr, fmt) => {
    const box = document.querySelector(id);
    box.innerHTML='';
    if (!arr.length) { box.innerHTML = '<li>Nothing yet.</li>'; return; }
    arr.forEach(item => { const li = document.createElement('li'); li.innerHTML = fmt(item); box.append(li); });
  };
  renderList('#assets', assets, a => `${a.name} · ${a.type || ''} · ${a.location || ''}`);
  renderList('#tickets', tickets, t => `${t.title} · ${t.location || ''} · ${t.status}`);
  renderList('#energy', energy, e => `${e.site || 'site'} · ${e.kwh || e.usage || 0} kWh`);
}

document.querySelector('#asset-form').onsubmit = async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  await api('/api/assets', { method: 'POST', body: JSON.stringify(data) });
  e.target.reset();
  refresh();
};

document.querySelector('#ticket-form').onsubmit = async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  await api('/api/tickets', { method: 'POST', body: JSON.stringify(data) });
  e.target.reset();
  refresh();
};

document.querySelector('#energy-form').onsubmit = async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  data.kwh = Number(data.kwh);
  await api('/api/energy-logs', { method: 'POST', body: JSON.stringify(data) });
  e.target.reset();
  refresh();
};

refresh();
