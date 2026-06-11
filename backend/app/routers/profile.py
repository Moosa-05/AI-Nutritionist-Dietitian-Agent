from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.schemas import UserProfilePayload
from app.database import SessionLocal
from app.models import UserProfile
import json

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.put('')
def update_profile(payload: UserProfilePayload, db: Session = Depends(get_db)):
    # Mocking authenticated user_id = 1
    profile = db.query(UserProfile).filter(UserProfile.user_id == 1).first()
    if not profile:
        profile = UserProfile(user_id=1)
        db.add(profile)
    
    profile.name = payload.name
    profile.age = payload.age
    profile.gender = payload.gender
    profile.height_cm = payload.heightCm
    profile.weight_kg = payload.weightKg
    profile.activity_level = payload.activityLevel
    profile.health_goal = payload.healthGoal
    profile.medical_conditions = json.dumps(payload.medicalConditions)
    profile.allergies = json.dumps(payload.allergies)
    profile.preferences = json.dumps(payload.preferences)
    
    db.commit()
    db.refresh(profile)
    
    return {'status': 'success', 'profile': payload.dict()}
