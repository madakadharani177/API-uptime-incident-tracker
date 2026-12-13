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

