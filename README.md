<<<<<<< HEAD
# AI Nutritionist & Dietitian Agent

A production-ready full-stack nutrition platform powered by FastAPI backend and React frontend, designed with the Clinical Organic healthcare aesthetic.

## Features

- Clinical Organic theme using green, sage, coral, and soft neutral backgrounds
- AI nutrition assistant with RAG knowledge retrieval
- Meal plan generation
- BMI calculator and health recommendations
- Nutrition insights and profile management
- FastAPI backend with SQLite development persistence

## Project Structure

- `frontend/` - React app with pages for Dashboard, Chat, Meal Planner, BMI, and Profile
- `backend/` - FastAPI API, RAG pipeline, knowledge base, and AI endpoint wrappers

## Setup

### Backend

1. Open a terminal in `backend`
2. Create a Python environment and activate it
3. Install dependencies:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

4. Create a `.env` file in `backend` with:

```env
OPENAI_API_KEY=your_api_key
```

5. Run the backend:

```powershell
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

### Frontend

1. Open a terminal in `frontend`
2. Install dependencies:

```powershell
npm install
```

3. Start the app:

```powershell
npm run dev
```

## Notes

- The backend uses a local SQLite database for development and a simple FastAPI authentication flow.
- The AI agent is built to retrieve nutrition content from the knowledge base and generate responses using Gemini 2.5 Flash (`gemini-2.5-flash`) and `text-embedding-004`.
- Update `backend/app/config.py` as needed for production database and model configuration.
=======
# AI-Nutritionist-Dietitian-Agent
AI-powered nutrition and dietitian assistant built with React, FastAPI, Python, and LLM integration for personalized meal planning, BMI analysis, and nutrition recommendations.
>>>>>>> 8bba96e679777dd78674b18f646b53f79e1205d3
