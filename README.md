# NeuraLearn AI — Demonstration Backend & Local MongoDB Setup

Backend prototype for **NeuraLearn AI** (GCET, Greater Noida — B.Tech Final Year Project), implementing the multi-agent study pipeline from the presentation with a locally hosted **MongoDB** database, hosted at **`https://neuralearn.eldian-network.tech`** (server IP **`141.94.175.194`**).

## Architecture (Matches Presentation Slide 6)

```
Student Query (POST /api/topics/process)
        │
        ▼
  Orchestrator Agent  ──► Intent, Subject, Complexity & MongoDB Lookup
        │
   ┌────┼────────────────┬──────────────────┐
   ▼                     ▼                  ▼
Video Agent        Summary Agent     Explanation Agent
(Curated Videos)   (Concise Bullets) (Adaptive Steps)
   └────┬────────────────┴──────────────────┘
        ▼
Unified Learning Response  ──► Saved to MongoDB (topics & querylogs)
```

- **Works for ANY topic or question**:
  - **18 pre-seeded engineering topics** across Operating Systems, DBMS, Data Structures, Computer Networks, Machine Learning, Thermodynamics, Signals & Systems, and Engineering Mathematics.
  - **Fallback dynamic synthesis**: Any unseen topic (e.g., *"Docker containers"*, *"Quantum computing"*, *"Photosynthesis"*) still returns curated YouTube discovery links, a 3-point exam summary, and an adaptive step-by-step explanation — and automatically caches the generated topic in local MongoDB.

---

## Project Structure

```
neuralearn/
├── index.html                        # Frontend UI served directly by Express & Nginx
├── backend/
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── server.js                 # Express server bound to 0.0.0.0:5000
│       ├── seed.js                   # MongoDB seeder (auto-runs on empty DB)
│       ├── config/db.js              # Local MongoDB (127.0.0.1:27017) connector
│       ├── models/
│       │   ├── Topic.js              # Curated & generated study topics
│       │   └── QueryLog.js           # Student query logs & agent traces
│       ├── agents/orchestrator.js    # 4-agent topic processing pipeline
│       ├── routes/api.js             # REST API endpoints
│       └── data/seedTopics.js        # 18 pre-seeded B.Tech topics
└── deploy/
    ├── nginx-neuralearn.conf         # Nginx vhost for neuralearn.eldian-network.tech
    ├── neuralearn.service            # systemd service for 24/7 hosting
    └── setup-server.sh               # Quick Ubuntu/Debian setup script
```

---

## Hosting Everything on `neuralearn.eldian-network.tech` (`141.94.175.194`)

### Step 1: DNS Record (in your `eldian-network.tech` DNS panel)

Add an **A Record**:

| Type | Host / Name | Points To / Value | TTL |
|------|-------------|-------------------|-----|
| `A`  | `neuralearn` | `141.94.175.194` | Auto / 300 |

*(DNS is case-insensitive, so `Neuralearn.Eldian-Network.tech` and `neuralearn.eldian-network.tech` resolve identically.)*

### Step 2: Copy Project & Run Setup on Your Server

```bash
# On server 141.94.175.194 (e.g., inside /opt/neuralearn)
chmod +x deploy/setup-server.sh
./deploy/setup-server.sh
```

### Step 3: Run Backend as a Background Service (`systemd`)

Edit `User` and `WorkingDirectory` in `deploy/neuralearn.service` if your server path is not `/opt/neuralearn/backend`, then enable it:

```bash
sudo cp deploy/neuralearn.service /etc/systemd/system/neuralearn.service
sudo systemctl daemon-reload
sudo systemctl enable --now neuralearn
sudo systemctl status neuralearn
```

### Step 4: Configure Nginx & Free HTTPS (Certbot)

```bash
sudo cp deploy/nginx-neuralearn.conf /etc/nginx/sites-available/neuralearn
sudo ln -sf /etc/nginx/sites-available/neuralearn /etc/nginx/sites-enabled/neuralearn
sudo nginx -t && sudo systemctl reload nginx

# Issue free Let's Encrypt SSL certificate for HTTPS
sudo apt-get update && sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d neuralearn.eldian-network.tech
```

Everything (frontend + backend API + local MongoDB) is now live at **`https://neuralearn.eldian-network.tech`**!

---

## Local Development

```bash
cd backend
npm install
npm run seed
npm start
```

Open `http://127.0.0.1:5000` in your browser.

---

## API Reference & Test Commands

### 1. Health Check
```bash
curl https://neuralearn.eldian-network.tech/api/health
```

### 2. Process Any Topic / Question (Multi-Agent Pipeline)
```bash
curl -X POST https://neuralearn.eldian-network.tech/api/topics/process \
  -H "Content-Type: application/json" \
  -d '{"query": "Explain deadlock in operating systems", "level": "intermediate"}'
```

Unseen topic example (still replies & caches into local MongoDB):
```bash
curl -X POST https://neuralearn.eldian-network.tech/api/topics/process \
  -H "Content-Type: application/json" \
  -d '{"query": "How does Docker containerization work?", "level": "beginner"}'
```

### 3. List All Topics in MongoDB
```bash
curl https://neuralearn.eldian-network.tech/api/topics
```

### 4. View Processed Query History & Agent Traces
```bash
curl https://neuralearn.eldian-network.tech/api/history
```
