from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth, profile, nutrition, ai_agent
from app.database import init_db

app = FastAPI(
    title='Clinical Organic Nutrition Agent',
    description='AI Nutritionist & Dietitian backend with RAG and personalized guidance.',
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=['http://localhost:4173'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

app.include_router(auth.router, prefix='/api/auth', tags=['auth'])
app.include_router(profile.router, prefix='/api/profile', tags=['profile'])
app.include_router(nutrition.router, prefix='/api/nutrition', tags=['nutrition'])
app.include_router(ai_agent.router, prefix='/api/ai', tags=['ai'])

@app.on_event('startup')
def on_startup():
    init_db()

@app.get('/api/health')
def health():
    return {'status': 'ok'}
