# API Uptime & Incident Tracker

A full-stack internal web application built with the MERN stack (**MongoDB, Express.js, React.js, Node.js**) to monitor API endpoint health/response times and log/resolve incidents with persistent history.

## Features
- **Monitored Services:** Add API endpoints (`Service Name`, `Endpoint URL`, `Category`) and run live health/latency (`ms`) checks.
- **Incident Logging & Resolution:** Log incidents against affected services (`Investigating`) and mark them `Resolved` once fixed.
- **Live Summary Cards:** Real-time counts for Monitored Services, Operational, Degraded / Down, and Open Incidents.
- **Persistent Storage:** Stores services and incidents in MongoDB Atlas (`api_uptime_tracker`).

## Project Structure
- `backend/` — Node.js + Express REST API server and Mongoose models (`Service`, `Incident`)
- `frontend/` — React + Vite dashboard UI

## Setup & Run Locally
1. **Backend:**
   ```bash
   cd backend
   npm install
   # Add MONGO_URI and PORT in backend/.env
   npm start