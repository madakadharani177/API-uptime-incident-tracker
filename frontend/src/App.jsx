import { useEffect, useState } from 'react';
import './index.css';

const API_BASE =
  (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '') + '/api';

export default function App() {
  const [services, setServices] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkingId, setCheckingId] = useState(null);
  const [error, setError] = useState('');

  const [serviceForm, setServiceForm] = useState({
    name: '',
    url: '',
    category: 'REST API',
  });

  const [incidentForm, setIncidentForm] = useState({
    serviceId: '',
    title: '',
    description: '',
    severity: 'Medium',
  });

  const fetchAllData = async () => {
    try {
      setError('');
      const [srvRes, incRes] = await Promise.all([
        fetch(`${API_BASE}/services`),
        fetch(`${API_BASE}/incidents`),
      ]);
      if (!srvRes.ok || !incRes.ok) {
        throw new Error('Failed to fetch data from backend');
      }
      const srvData = await srvRes.json();
      const incData = await incRes.json();
      setServices(srvData);
      setIncidents(incData);

      if (srvData.length > 0 && !incidentForm.serviceId) {
        setIncidentForm((prev) => ({ ...prev, serviceId: srvData[0]._id }));
      }
    } catch (err) {
      setError(err.message || 'Backend connection error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const handleAddService = async (e) => {
    e.preventDefault();
    if (!serviceForm.name.trim() || !serviceForm.url.trim()) return;

    try {
      setError('');
      const res = await fetch(`${API_BASE}/services`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(serviceForm),
      });
      if (!res.ok) throw new Error('Could not add service');
      const created = await res.json();
      setServices((prev) => [created, ...prev]);
      setServiceForm({ name: '', url: '', category: 'REST API' });
      setIncidentForm((prev) => ({ ...prev, serviceId: prev.serviceId || created._id }));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCheckService = async (id) => {
    try {
      setCheckingId(id);
      setError('');
      const res = await fetch(`${API_BASE}/services/${id}/check`, {
        method: 'POST',
      });
      if (!res.ok) throw new Error('Health check failed');
      const updated = await res.json();
      setServices((prev) => prev.map((s) => (s._id === id ? updated : s)));
    } catch (err) {
      setError(err.message);
    } finally {
      setCheckingId(null);
    }
  };

  const handleDeleteService = async (id) => {
    try {
      setError('');
      const res = await fetch(`${API_BASE}/services/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Delete failed');
      setServices((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCreateIncident = async (e) => {
    e.preventDefault();
    if (!incidentForm.serviceId || !incidentForm.title.trim()) return;

    try {
      setError('');
      const res = await fetch(`${API_BASE}/incidents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(incidentForm),
      });
      if (!res.ok) throw new Error('Could not log incident');
      const created = await res.json();
      setIncidents((prev) => [created, ...prev]);
      setIncidentForm((prev) => ({ ...prev, title: '', description: '' }));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleResolveIncident = async (id) => {
    try {
      setError('');
      const res = await fetch(`${API_BASE}/incidents/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Resolved' }),
      });
      if (!res.ok) throw new Error('Could not resolve incident');
      const updated = await res.json();
      setIncidents((prev) => prev.map((inc) => (inc._id === id ? updated : inc)));
    } catch (err) {
      setError(err.message);
    }
  };

  const operationalCount = services.filter((s) => s.status === 'Operational').length;
  const issueCount = services.filter((s) => s.status !== 'Operational').length;
  const activeIncidentsCount = incidents.filter((i) => i.status !== 'Resolved').length;

  return (
    <div className="app-container">
      <header className="header">
        <div>
          <h1>API Uptime &amp; Incident Tracker</h1>
          <p className="subtitle">Real-time endpoint monitoring and incident response log</p>
        </div>
        <button className="btn btn-secondary" onClick={fetchAllData}>
          Refresh All
        </button>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Monitored Services</span>
          <strong className="stat-value">{services.length}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Operational</span>
          <strong className="stat-value ok">{operationalCount}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Degraded / Down</span>
          <strong className="stat-value warn">{issueCount}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Open Incidents</span>
          <strong className="stat-value crit">{activeIncidentsCount}</strong>
        </div>
      </section>

      <section className="forms-grid">
        <form className="card" onSubmit={handleAddService}>
          <h2>Add Monitored Service</h2>
          <label>
            Service Name
            <input
              type="text"
              placeholder="e.g., GitHub API"
              value={serviceForm.name}
              onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
              required
            />
          </label>
          <label>
            Endpoint URL
            <input
              type="url"
              placeholder="https://api.github.com"
              value={serviceForm.url}
              onChange={(e) => setServiceForm({ ...serviceForm, url: e.target.value })}
              required
            />
          </label>
          <label>
            Category
            <input
              type="text"
              value={serviceForm.category}
              onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })}
            />
          </label>
          <button type="submit" className="btn btn-primary">
            Add Service
          </button>
        </form>

        <form className="card" onSubmit={handleCreateIncident}>
          <h2>Report an Incident</h2>
          <label>
            Affected Service
            <select
              value={incidentForm.serviceId}
              onChange={(e) => setIncidentForm({ ...incidentForm, serviceId: e.target.value })}
              required
            >
              {services.length === 0 ? (
                <option value="">Add a service first</option>
              ) : (
                services.map((srv) => (
                  <option key={srv._id} value={srv._id}>
                    {srv.name}
                  </option>
                ))
              )}
            </select>
          </label>
          <label>
            Incident Title
            <input
              type="text"
              placeholder="e.g., Elevated 502 latency"
              value={incidentForm.title}
              onChange={(e) => setIncidentForm({ ...incidentForm, title: e.target.value })}
              required
            />
          </label>
          <label>
            Severity
            <select
              value={incidentForm.severity}
              onChange={(e) => setIncidentForm({ ...incidentForm, severity: e.target.value })}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </label>
          <label>
            Notes
            <input
              type="text"
              placeholder="Optional context or root cause"
              value={incidentForm.description}
              onChange={(e) => setIncidentForm({ ...incidentForm, description: e.target.value })}
            />
          </label>
          <button type="submit" className="btn btn-danger" disabled={services.length === 0}>
            Log Incident
          </button>
        </form>
      </section>

      <section className="card section-block">
        <h2>Services Status</h2>
        {loading ? (
          <p className="muted">Loading services...</p>
        ) : services.length === 0 ? (
          <p className="muted">No services added yet. Add an API above to start monitoring.</p>
        ) : (
          <div className="list-stack">
            {services.map((srv) => (
              <div key={srv._id} className="row-item">
                <div>
                  <div className="row-title">
                    <strong>{srv.name}</strong>
                    <span className={`badge status-${srv.status.toLowerCase()}`}>
                      {srv.status}
                    </span>
                    <span className="tag">{srv.category}</span>
                  </div>
                  <div className="row-meta">
                    <span>{srv.url}</span>
                    <span>•</span>
                    <span>Latency: {srv.responseTime} ms</span>
                  </div>
                </div>
                <div className="row-actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleCheckService(srv._id)}
                    disabled={checkingId === srv._id}
                  >
                    {checkingId === srv._id ? 'Checking...' : 'Check Now'}
                  </button>
                  <button
                    className="btn btn-ghost"
                    onClick={() => handleDeleteService(srv._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="card section-block">
        <h2>Incident History</h2>
        {incidents.length === 0 ? (
          <p className="muted">No incidents recorded yet.</p>
        ) : (
          <div className="list-stack">
            {incidents.map((inc) => (
              <div key={inc._id} className="row-item">
                <div>
                  <div className="row-title">
                    <strong>{inc.title}</strong>
                    <span className={`badge sev-${inc.severity.toLowerCase()}`}>
                      {inc.severity}
                    </span>
                    <span className={`badge inc-${inc.status.toLowerCase()}`}>
                      {inc.status}
                    </span>
                  </div>
                  <div className="row-meta">
                    <span>Service: {inc.serviceId?.name || 'Removed Service'}</span>
                    {inc.description && (
                      <>
                        <span>•</span>
                        <span>{inc.description}</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="row-actions">
                  {inc.status !== 'Resolved' && (
                    <button
                      className="btn btn-success"
                      onClick={() => handleResolveIncident(inc._id)}
                    >
                      Mark Resolved
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}