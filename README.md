# 🎙️ VoiceFlow AI — Lead Qualification Dashboard (Demo)

> Demo / portfolio project: a voice-agent dashboard for B2B lead qualification & appointment scheduling, built on [Bolna](https://bolna.ai). Seeded data is simulated unless you configure your own Bolna account.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)
![Bolna](https://img.shields.io/badge/Bolna-Voice_AI-3b82f6)
[![Deployed on Render](https://img.shields.io/badge/Deployed-Render-46E3B7?logo=render&logoColor=white)](https://voiceflow-bolna-dashboard.onrender.com)

## 🚀 Live Demo

🔗 **Deployed App**: [https://voiceflow-bolna-dashboard.onrender.com](https://voiceflow-bolna-dashboard.onrender.com)

**Full Flow**: User → Web App → Bolna Voice Agent → Backend Webhook → Structured Output

Navigate to the **Live Demo** page in the sidebar to see the complete end-to-end flow in action.

---

## 📋 Use Case (illustrative)

**Scenario**: A B2B team wants to respond to inbound leads faster than a manual
call queue allows.

**Demo approach**: An AI voice agent is configured to place outbound calls,
qualify leads using **BANT criteria** (Budget, Authority, Need, Timeline), and
record structured outcomes via webhook for review in this dashboard.

> No performance, cost, or conversion metrics are claimed for this project.
> Any numbers shown in the seeded dashboard / demo data are simulated
> examples, not measured production results.

---

## 🏗️ Architecture

```
┌──────────────┐     ┌──────────────────┐     ┌──────────────┐
│   Frontend   │────▸│  Express Backend  │────▸│  Bolna API   │
│  (Vite SPA)  │◂────│   (Port 3001)     │◂────│  Voice Agent │
│  Port 5173   │     │                  │     │              │
└──────────────┘     │  ┌────────────┐  │     └──────────────┘
                     │  │  SQLite DB │  │
                     │  └────────────┘  │
                     │  ┌────────────┐  │
                     │  │  Webhook   │◂─── Bolna POST callbacks
                     │  │  Handler   │  │
                     │  └────────────┘  │
                     └──────────────────┘
```

## 🤖 Bolna Voice Agent

- **Agent**: LeadQualifier-Sarah
- **Persona**: Friendly, professional Business Development Representative
- **Qualification**: BANT framework (Budget, Authority, Need, Timeline)
- **Stack**: Deepgram Nova-3 (STT) → GPT-4o-mini (LLM) → ElevenLabs (TTS)
- **Webhook**: Real-time call data extraction via POST callbacks

### Structured System Prompt

The agent uses a carefully engineered prompt with:
- **Personality** definition (warm, professional, concise)
- **Conversation rules** (one question at a time, no pressure)
- **BANT qualification criteria** with specific probing questions
- **Guardrails** (no pricing, no competitor bashing, respect opt-outs)

---

## 📱 Web App — 6 Pages

| Page | Description |
|------|-------------|
| **Dashboard** | KPI cards, qualification funnel, live activity feed |
| **🔴 Live Demo** | Interactive full-flow demonstration |
| **Campaigns** | Create/manage outbound calling campaigns |
| **Call Logs** | Searchable table with expandable transcripts & BANT data |
| **Analytics** | 4 Chart.js visualizations (trends, disposition, scores, hourly) |
| **Settings** | Agent prompt editor, API key config, Bolna JSON payload preview |

---

## ⚡ Quick Start

```bash
# Clone the repo
git clone https://github.com/iamjaswanthsai/voiceflow-bolna-dashboard.git
cd voiceflow-bolna-dashboard

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your Bolna API key (or leave DEMO_MODE=true)

# Seed demo data
npm run seed

# Start development servers
npm run dev
# Frontend: http://localhost:5173
# Backend:  http://localhost:3001
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `BOLNA_API_KEY` | Your Bolna API key | `demo_key` |
| `BOLNA_API_URL` | Bolna API endpoint | `https://api.bolna.ai` |
| `PORT` | Backend server port | `3001` |
| `DEMO_MODE` | Use simulated data | `true` |

### Tests

```bash
npm test   # Node built-in test runner (smoke tests, no extra deps)
npm run build
```

---

## 🔧 Tech Stack

- **Frontend**: Vanilla JS + Vite (SPA with hash router)
- **Styling**: Custom CSS — dark mode glassmorphism, CSS variables
- **Backend**: Express.js (Node.js)
- **Database**: SQLite via better-sqlite3
- **Charts**: Chart.js 4.x
- **Voice AI**: Bolna API (Deepgram + GPT-4o-mini + ElevenLabs)

## 📂 Project Structure

```
├── server/
│   ├── index.js              # Express server
│   ├── routes/
│   │   ├── api.js            # REST API (campaigns, calls, analytics)
│   │   ├── webhook.js        # Bolna webhook handler
│   │   └── bolna.js          # Bolna API proxy
│   ├── services/
│   │   └── bolna.js          # Bolna API client
│   └── db/
│       ├── schema.sql        # SQLite schema
│       ├── database.js       # Queries & helpers
│       └── seed.js           # Demo data seeder
├── src/
│   ├── index.html            # HTML shell
│   ├── main.js               # App entry & routing
│   ├── styles/               # CSS design system + page styles
│   ├── pages/                # Dashboard, Demo, Campaigns, Calls, Analytics, Settings
│   ├── components/           # Sidebar
│   └── utils/                # Router, API client, helpers
├── package.json
├── vite.config.js
└── .env.example
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/analytics` | Dashboard analytics & KPIs |
| GET/POST | `/api/campaigns` | Campaign CRUD |
| GET | `/api/calls` | Call logs (with search/filter) |
| GET | `/api/agent-config` | Agent configuration |
| PUT | `/api/agent-config` | Update agent config |
| POST | `/api/webhook/bolna` | Bolna webhook receiver |
| POST | `/api/bolna/agent` | Create agent on Bolna |
| POST | `/api/bolna/call` | Initiate outbound call |
| GET | `/api/bolna/config-payload` | Preview Bolna API payload |

---

## ⚠️ Limitations & Security Notes

This is a demo/portfolio project, **not production-ready**:

- **No authentication or authorization** — every API route (including
  `PUT /api/agent-config` and campaign/call endpoints) is open to anyone who
  can reach the server. Do not expose it publicly with real data or a real
  Bolna key without adding auth first.
- **CORS is wide open** — the server uses `app.use(cors())` with no origin
  allowlist.
- **Webhook is unauthenticated** — `POST /api/webhook/bolna` performs no
  signature/secret verification, so forged events could be accepted. Add
  Bolna webhook verification (or a shared secret) before real use.
- **Masked key exposure** — `GET /api/agent-config` returns a masked form of
  the configured API key (prefix/suffix). Combined with no auth, treat the
  deployment as trusted-network only.
- **Secrets** — set `BOLNA_API_KEY` only via environment variables / your
  host's secret manager (see `render.yaml`: `sync: false`). Never commit a
  real key to git.
- **Storage** — SQLite is a local file (`server/db/voiceflow.db`, gitignored
  along with its `-wal`/`-shm` sidecars); it is ephemeral on most PaaS free
  tiers and not suitable for multi-instance deployments.
- **Demo mode** — with `DEMO_MODE=true` (the `.env.example` default) Bolna
  calls are simulated and seeded data is fictional.

## 📄 License

MIT — see [LICENSE](LICENSE).
