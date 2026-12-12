# API Uptime & Incident Tracker

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application for real-time API health monitoring, latency tracking, and internal incident management.

## 🚀 Key Features
- **Live Service Health Checks:** Monitor REST APIs, Web Apps, Microservices, and Webhooks with real-time HTTP status verification and response latency (`ms`) tracking.
- **Incident Reporting & Resolution Workflow:** Log service incidents (`Investigating`), assign severity levels (`Low`, `Medium`, `High`, `Critical`), and mark issues `Resolved` with persistent MongoDB storage.
- **Real-Time Summary Dashboard:** View overall system health at a glance (`Monitored Services`, `Operational`, `Degraded / Down`, `Open Incidents`).
- **Centralized Historical Logs:** Maintain a searchable audit trail of past outages and root-cause notes to prevent duplicate debugging.

## 🛠️ Tech Stack
- **Frontend:** React.js, Vite, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose

## 📂 Project Structure
```text
API-uptime-incident-tracker/
├── backend/         # Express REST API, Mongoose models & health-check routes
├── frontend/        # React + Vite dashboard UI
└── README.md        # Project documentation
