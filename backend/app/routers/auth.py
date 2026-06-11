from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from passlib.context import CryptContext
from jose import jwt
from app.schemas import UserCreate, UserLogin, TokenResponse
from app.database import SessionLocal
from app.models import User

router = APIRouter()

pwd_context = CryptContext(schemes=['bcrypt'], deprecated='auto')
SECRET_KEY = 'clinicalorganic-secret'
ALGORITHM = 'HS256'


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post('/register', response_model=TokenResponse)
def register(payload: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == payload.email).first()
    if existing:
        raise HTTPException(status_code=400, detail='Email already registered')

    hashed = pwd_context.hash(payload.password)
    user = User(email=payload.email, hashed_password=hashed, full_name=payload.full_name)
    db.add(user)
    db.commit()
    db.refresh(user)
    token = jwt.encode({'sub': user.email}, SECRET_KEY, algorithm=ALGORITHM)
    return {'access_token': token}

@router.post('/login', response_model=TokenResponse)
def login(payload: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user or not pwd_context.verify(payload.password, user.hashed_password):
        raise HTTPException(status_code=401, detail='Invalid credentials')
    token = jwt.encode({'sub': user.email}, SECRET_KEY, algorithm=ALGORITHM)
    return {'access_token': token}
