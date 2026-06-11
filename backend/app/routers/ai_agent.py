from fastapi import APIRouter
from app.schemas import ChatRequest, ChatResponse, MealPlanRequest, MealPlanResponse
from app.core.knowledge_base import knowledge_base
from app.core.llm_client import generate_response

router = APIRouter()

@router.post('/chat', response_model=ChatResponse)
def chat(payload: ChatRequest):
    # Inject user profile into the prompt to provide context
    enriched_prompt = f"User Profile: {payload.profile.age}yo {payload.profile.gender}, Activity: {payload.profile.activityLevel}."
    if payload.profile.medicalConditions:
        enriched_prompt += f" Medical Conditions: {', '.join(payload.profile.medicalConditions)}."
    if payload.profile.allergies:
        enriched_prompt += f" Allergies: {', '.join(payload.profile.allergies)}."
    if payload.profile.preferences:
        enriched_prompt += f" Preferences: {', '.join(payload.profile.preferences)}."
    
    enriched_prompt += f"\n\nUser Question: {payload.prompt}"

    retrieved = knowledge_base.query(payload.prompt)
    assistant_text = generate_response(enriched_prompt, retrieved)
    return {'messages': [
        {'role': 'assistant', 'text': assistant_text},
    ]}

@router.post('/meal-plan', response_model=MealPlanResponse)
def meal_plan(payload: MealPlanRequest):
    prompt = f"Create a personalized meal plan for a {payload.profile.age}-year-old {payload.profile.gender} with goals of {payload.goal}."
    prompt += f" Medical conditions: {', '.join(payload.profile.medicalConditions)}. Preferences: {', '.join(payload.profile.preferences)}."
    retrieved = knowledge_base.query(prompt)
    assistant_text = generate_response(prompt, retrieved)
    return {'plan': assistant_text}
