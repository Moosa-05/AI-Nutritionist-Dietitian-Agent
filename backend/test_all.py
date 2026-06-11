from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

print("Testing AI Chat...")
chat_payload = {
    "prompt": "What should I eat for diabetes?",
    "profile": {
        "name": "Alex",
        "age": 30,
        "gender": "Female",
        "heightCm": 170,
        "weightKg": 70,
        "activityLevel": "Moderate",
        "healthGoal": "Manage diabetes",
        "medicalConditions": ["Diabetes Type 2", "Hypertension"],
        "allergies": ["Peanuts"],
        "preferences": ["Vegetarian"]
    }
}
res = client.post("/api/ai/chat", json=chat_payload)
print(res.status_code)
if res.status_code == 200:
    print(res.json()['messages'][0]['text'][:200], "...")
else:
    print(res.text)

print("\nTesting Profile Update...")
# create DB tables if missing to ensure update works
from app.database import engine, Base
Base.metadata.create_all(bind=engine)

res = client.put("/api/profile", json=chat_payload["profile"])
print(res.status_code)
print(res.json())
