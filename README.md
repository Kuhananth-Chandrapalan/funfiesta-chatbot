# FunFiesta Chatbot

React frontend + Flask chatbot API with TensorFlow/NLTK.

## Layout

- **backend/** – Flask API  
  - **backend/Models/** – `app.py`, model files, `intents.json`, `words.pkl`, `classes.pkl`  
  - **backend/requirements.txt** – Python deps  
- **frontend/** – React app  
  - **frontend/src/** – App, Home, Layout, pages/, assets/

## Run

**Backend** (http://127.0.0.1:5000):

```bash
pip install -r backend/requirements.txt
./run_backend.sh
# or: cd backend/Models && python3 app.py
```

**Frontend** (http://localhost:3000):

```bash
cd frontend && npm install && npm start
# or: ./run_frontend.sh
```

Frontend proxies `/chat` to the backend. Use the chatbot at http://localhost:3000.

## Frontend scripts (from `frontend/`)

- `npm start` – dev server
- `npm run build` – production build
- `npm test` – tests

## First-time setup

1. Backend: `pip install -r backend/requirements.txt`
2. Frontend: `cd frontend && npm install`
3. If frontend build fails: `cd frontend && rm -rf node_modules/.cache && npm start`
