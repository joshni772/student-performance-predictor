Preview for site :
https://student-performance-predictor-puce.vercel.app/
# Student Performance Predictor

A local, database-free student support dashboard based on the final two-input predictor in the attached notebook. The Next.js interface sends study hours and attendance to a FastAPI service, which returns the notebook's rule-based pass/fail result, indicator score, status labels, and suggestions.

> **Model note:** The notebook's final dashboard uses a transparent rule: **PASS** when daily study time is at least 5 hours **and** attendance is at least 75%; otherwise **FAIL**. Its earlier scikit-learn experiments require a separate CSV dataset, which was not included with the uploaded notebook. This project therefore does not claim to train or run a machine-learning model. The score shown is an indicator, not a probability or a guaranteed exam outcome.

## Requirements

- Node.js 20.9 or newer and npm
- Python 3.10 or newer
- VS Code (recommended)

## Run in VS Code

1. Open this `student-performance-predictor` folder in VS Code.
2. Open **Terminal → New Terminal** and start the backend in the first terminal:

   ```bash
   cd backend
   python -m venv .venv
   ```

   Activate the virtual environment, then install and start FastAPI:

   **Windows PowerShell**
   ```powershell
   .\.venv\Scripts\Activate.ps1
   python -m pip install -r requirements.txt
   uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```

   **macOS / Linux**
   ```bash
   source .venv/bin/activate
   python -m pip install -r requirements.txt
   uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```

   Leave this terminal running. The API docs are available at <http://127.0.0.1:8000/docs>.

3. Open a **second** VS Code terminal and start Next.js:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. Open <http://localhost:3000> in your browser. Both terminals must remain running while you use the app.

## Run the checks

Backend unit tests (from the project root, with the backend virtual environment activated):

```bash
cd backend
python -m unittest discover -s tests -v
```

Frontend production build:

```bash
cd frontend
npm run build
```

## Project layout

```text
student-performance-predictor/
├── backend/
│   ├── app/main.py          # FastAPI app, CORS, health and prediction endpoints
│   ├── app/predictor.py     # Notebook rule, score and recommendations
│   ├── requirements.txt
│   └── tests/               # Standard-library unit tests
├── frontend/
│   ├── app/page.tsx         # Interactive predictor dashboard
│   ├── app/globals.css      # Responsive visual design
│   ├── app/layout.tsx
│   └── package.json
└── README.md
```

The app does not require a database, login, API key, or external service. The API can be configured for another local address with `NEXT_PUBLIC_API_BASE_URL` (see `frontend/.env.example`).
=======
# student-performance-predictor
>>>>>>> bffab395ca82a79b9d365e39b7e734d28d2bc176
