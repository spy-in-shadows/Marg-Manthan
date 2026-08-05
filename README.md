# 🚆 Marg-Manthan: Alternate Railway Route Optimizer

Marg-Manthan is a high-performance, budget-aware, and deadline-constrained railway route planning system designed for the massive Indian Railways network. By pairing an **A* Search Pathfinder** on a time-expanded topological network with a **Node.js Express Gateway** and a **React Frontend**, Marg-Manthan discovers optimal direct and connecting train itineraries dynamically.

The system is fully scaled and preprocessed, indexing **8,607 stations**, **8,490 trains**, and **170,340 timetable records** into **31,128 network edges** to calculate complex transit paths in milliseconds.

---

## ✨ Features

*   **🔍 Direct & Connecting Searches**: Discovers paths with up to 2 transfers (3 trains total) dynamically routing across multi-day schedules.
*   **⚡ A* Pathfinder Engine**: Guided by single-source undirected topological shortest path distance heuristics to restrict expansions and return routes instantly.
*   **📅 Weekly Running Constraints**: Evaluates calendar operability. Intermediate departure dates at station $u$ are back-calculated to check if the train operates on that day from its source station:
    $$W_{src} = W_{dep} - (\text{day}_u - 1) \pmod 7$$
    Prunes invalid direct trains and shifts connecting routes forward day-by-day (up to 7 days) to find the next valid scheduled run.
*   **🕒 Temporal Connection & Layovers**: Computes layout layovers (minimum 15 mins, maximum 18 hours) across absolute datetimes, dynamically accounting for overnight shifts and multi-day train segments.
*   **💰 Budget-Aware Class Pruning**: Prunes individual class ticket combinations that exceed the user's maximum budget constraint.
*   **🚀 Concurrent API Query Engine**: Executes parallel seat availability checks (using thread pools), deduplicates segment-level queries to save API quota, and uses strict connection socket timeouts.
*   **🔌 API Circuit Breaker**: Instantly intercepts `HTTP 429` Rate Limit errors from external RapidAPIs, falling back to deterministic synthetic generators to preserve speed.
*   **🎨 User-Centric Hero & Branding**: Clean landing page focusing on traveler pain points (*"No Direct Tickets? Beat the Waitlist"*), styled with glowing status tickers, custom SVG train-shaped graph logos, and IRCTC-themed accents.
*   **📋 Results Page Inline Search**: Refactored results layout featuring inline station autocompletion, swap tools, and Date/Budget modifiers to update query routes without leaving the page.
*   **⏳ Pulsing Skeleton Loaders**: Native, premium pulsing placeholders for cards and sidebar parameters to improve visual feedback during search execution.

---

## 🛠 Tech Stack

| Category | Technology |
|---|---|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS |
| **Gateway Tier** | Node.js, Express, Axios, CORS (whitelisted origins) |
| **Routing Tier** | Python 3.11, FastAPI, Uvicorn, NetworkX |
| **Database** | PostgreSQL (`train_schedule` table), static Graph Pickles (`graph.pkl`) |

---

## 📂 Project Structure

```text
Marg-Manthan/
│
├── backend/
│   ├── data/                      # Cleaned CSV datasets, running_days.json, and graph.pkl
│   ├── database/                  # SQL schema definitions (schema.sql)
│   ├── scripts/                   # PG Batch database loader (load_db.js)
│   ├── src/                       # Node.js Express Gateway (App & Process lifecycle)
│   ├── python_service/            # FastAPI Python Routing Service
│   │   ├── app/                   # API routes & main.py Pydantic schemas
│   │   ├── graph/                 # A* pathfinder & direct route solver (route_search.py)
│   │   └── venv/                  # Python Virtual Environment
│   └── package.json
│
├── frontend/                      # React Frontend Web Application (Vite Client)
│   ├── src/
│   │   ├── components/            # UI components (Emblem, Navbar, BookingModal)
│   │   ├── pages/                 # Home, Results, TrainDetails, About
│   │   └── services/              # Centralized Axios client (api.ts)
│   ├── .env                       # Environment URL configuration
│   └── package.json
│
└── README.md
```

---

## ⚙️ How It Works

1.  **Static Preprocessing**: During startup, the Python service loads the NetworkX database graph (`graph.pkl`) and indexes station timetables into fast lookup memory mappings.
2.  **Topological BFS**: Once a search query (Source $\rightarrow$ Destination) is received, the pathfinder runs a single-source BFS on the undirected station network to map the minimum train hops from the target station to all other nodes.
3.  **A* Pathfinder Execution**: Dijkstra's frontier is expanded, sorted by $f(u) = g(u) + h(u)$, where $h(u) = \text{hops} \times 120\text{ minutes}$. It filters out suburban local trains (numbers starting with `9`) and slow passenger/DEMU trains (starting with `5` or `7`) to avoid local loop explosions.
4.  **Temporal Layover Validation**: The pathfinder validates connecting windows at layovers, ensuring they fall between 15 minutes and 18 hours.
5.  **Parallel Seat/Fare Querying**: Discovered routes have their unique segment availability queried in parallel. Circuit-breakers trip and use fallback generators if API limits are hit.
6.  **Budget Filtering**: Routes exceeding the total budget are pruned, and class details are updated accordingly.

---

## 🚀 Installation & Running

### 1. Database Setup
Ensure PostgreSQL is running, then create the database and load the schema:
```bash
createdb railway_db
psql -d railway_db -f backend/database/schema.sql
```

Ensure you have your raw dataset placed inside the workspace, and run the Node.js batch loader to populate `170,340` stop records into the database in under 10 seconds:
```bash
cd backend
npm install
node scripts/load_db.js
```

### 2. Preprocess Network Graphs
Extract weekly schedules and compile station directories into memory index pickles:
```bash
cd backend/python_service
# Activate virtual environment
source venv/bin/activate
# Run preprocessor
python preprocessing/preprocess_data.py
```

### 3. Configure Environment Variables
Create a `.env` file inside the `backend/` directory:
```env
PORT=3000
DATABASE_URL=postgres://username:password@localhost:5432/railway_db
PYTHON_SERVICE_URL=http://localhost:8000
RAPIDAPI_KEY=your_rapidapi_key
RAPIDAPI_HOST=irctc1.p.rapidapi.com
ALLOWED_ORIGINS=http://localhost:5173
```

Create a `.env` file inside the `frontend/` directory:
```env
VITE_API_URL=http://localhost:3000
```

### 4. Run Services

#### Start FastAPI Python Routing Engine:
```bash
cd backend/python_service
source venv/bin/activate
python run_service.py
```

#### Start Node.js Express Gateway:
```bash
cd backend
npm run dev
```

#### Start Vite React Frontend:
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📄 License

This project is licensed under the MIT License.