# API Uptime & Incident Tracker

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application built to monitor external and internal API endpoints, measure response latency, and track server/API incidents from detection to resolution.

**Live Application:** https://api-uptime-incident-tracker-ui.onrender.com  
**Backend API Health Check:** https://api-uptime-incident-tracker.onrender.com/api/health  

---

## 1. Features & Functionality

- **Monitored Services Management:** Add API endpoints with service name, URL, and category; view real-time status (`Operational` / `Degraded` / `Down`) and response latency (ms).
- **On-Demand Health Checks:** Trigger manual endpoint checks (`Check Now`) to verify live HTTP status codes and response times.
- **Incident Logging & Lifecycle Tracking:** Report incidents linked to affected services with severity levels (`Low`, `Medium`, `High`, `Critical`), detailed notes, and status transitions (`Open` -> `Resolved`).
- **Live Operational Metrics:** Dashboard summary cards displaying total monitored services, operational count, open incidents, and resolved incidents.
- **Persistent Storage & Validation:** Input validation, structured error handling, and persistent storage using MongoDB Atlas.

---

## 2. Technologies Used

- **Frontend:** React.js (Vite), JavaScript (ES6+), CSS3, Fetch/Axios
- **Backend:** Node.js, Express.js, CORS, Dotenv
- **Database:** MongoDB Atlas, Mongoose ODM
- **Deployment & Dev Tools:** Render (Static Site & Web Service), Git, GitHub, VS Code, Code0 VS Code Extension

---

## 3. Application Architecture

```text
+-----------------------+        HTTPS / REST API        +-----------------------+
|   React.js Frontend   | -----------------------------> |  Node.js + Express    |
|  (Render Static Site) | <----------------------------- |  (Render Web Service) |
+-----------------------+          JSON Responses        +-----------+-----------+
                                                                     |
                                                              Mongoose ODM
                                                                     |
                                                         +-----------v-----------+
                                                         |     MongoDB Atlas     |
                                                         | (Services & Incidents)|
                                                         +-----------------------+


```
## 4. Screenshots & Live Demonstration
- **Live Application:** [https://api-uptime-incident-tracker-ui.onrender.com/](https://api-uptime-incident-tracker-ui.onrender.com/)
- **Backend Health Endpoint:** [https://api-uptime-incident-tracker-ui.onrender.com/api/health](https://api-uptime-incident-tracker-ui.onrender.com/api/health)

### Dashboard Overview & Forms
![Dashboard Overview](./screenshots/1-dashboard-overview.png)

### Service & Incident Forms
![Service and Incident Forms](./screenshots/2-forms-view.png)

### Services Status & Latency
![Services Status and Latency](./screenshots/3-services-status.png)

### Incident History & Resolution
![Incident History and Resolution](./screenshots/4-incident-history.png)

## 5. Security & Reliability Considerations
- Mongoose schemas enforce required fields, enum values (`Operational`, `Degraded`, `Down` for services; `Investigating`, `Identified`, `Resolved` for incidents), and structured data storage in MongoDB Atlas.
- Express `cors` middleware restricts cross-origin requests, while sensitive environment variables (`MONGO_URI`, `VITE_API_URL`) stay isolated via `.env` and Render environment settings.
- Health-check probes use explicit request timeouts and `try/catch` error handling so unreachable or slow endpoints return clear status/latency responses without crashing the server.

## 6. Future Enhancements
- Add scheduled background health checks (`node-cron`) with historical latency graphs and SLA uptime percentages.
- Integrate automated alerts (email, Slack, or webhooks) when a service moves to `Degraded` or `Down`.
- Add authentication and role-based access control for managing services and resolving incidents.

## 7. AI Development Experience (Code0 VS Code Extension)
- Installed and signed into the **Code0 (`frigga.code0`)** extension in VS Code and connected the `API-uptime-incident-tracker` repository to explore the project structure and inspect commits via **Git Tree**.
- Used the VS Code workspace workflow alongside Code0 while organizing frontend-backend API routes (`/api/services`, `/api/incidents`), health-check status/latency handling, and incident lifecycle states.
- Since local Copilot CLI and organisation-level repository graph indexing were not active in the local environment, all backend logic, MongoDB Atlas schemas, CORS configuration, and Render deployments were implemented, tested, and verified independently.
