from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

payload = {
    "prompt": "What should I eat for diabetes?",
    "profile": {
        "name": "Alex",
        "age": 30,
        "gender": "Female",
        "heightCm": 170,
        "weightKg": 70,
        "activityLevel": "Moderate",
        "medicalConditions": ["Hypertension"],
        "allergies": ["Peanuts"],
        "preferences": ["Vegetarian"]
    }
}

response = client.post("/api/ai/chat", json=payload)
print("Status Code:", response.status_code)
print("Response:", response.json())
