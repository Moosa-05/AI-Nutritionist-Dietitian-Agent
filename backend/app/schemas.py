from pydantic import BaseModel
from typing import List, Optional

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = 'bearer'

class UserCreate(BaseModel):
    email: str
    password: str
    full_name: str

class UserLogin(BaseModel):
    email: str
    password: str

class UserProfilePayload(BaseModel):
    name: str
    age: int
    gender: str
    heightCm: int
    weightKg: int
    activityLevel: str
    healthGoal: Optional[str] = 'General wellness'
    medicalConditions: List[str] = []
    allergies: List[str] = []
    preferences: List[str] = []

class BMIRequest(BaseModel):
    heightCm: int
    weightKg: int

class BMICalculation(BaseModel):
    bmi: float
    category: str
    recommendation: str

class NutritionInsight(BaseModel):
    calories: int
    protein: int
    carbohydrates: int
    fat: int
    waterIntake: str

class ChatRequest(BaseModel):
    prompt: str
    profile: UserProfilePayload

class ChatResponse(BaseModel):
    messages: List[dict]

class MealPlanRequest(BaseModel):
    goal: str
    profile: UserProfilePayload

class MealPlanResponse(BaseModel):
    plan: str
