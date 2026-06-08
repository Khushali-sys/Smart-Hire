# SmartHire

## Run the backend

1. Open a terminal in `backend`.
2. Create and activate a virtual environment.
3. Install dependencies with `pip install -r requirements.txt`.
4. Start the API with `python -m uvicorn app.main:app --reload --port 8000`.

The backend now defaults to a local SQLite database at `backend/smarthire.db`, so PostgreSQL is not required for a first run.

Optional environment variables:

- `OPENAI_API_KEY` for real AI-generated resume parsing, questions, and feedback.
- `DATABASE_URL` if you want PostgreSQL instead of SQLite.
- `CORS_ORIGINS` if your frontend will run on a different host.

## Run the frontend

1. Open a second terminal in `frontend`.
2. Install dependencies with `npm install`.
3. Create `.env` from `.env.example` if needed.
4. Start the app with `npm run dev`.

The frontend expects the backend at `http://localhost:8000/api/v1`.

## Default URLs

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:8000`
- Swagger docs: `http://localhost:8000/docs`
