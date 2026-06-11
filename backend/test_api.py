import requests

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

response = requests.post("http://127.0.0.1:8000/api/ai/chat", json=payload)
print("Status Code:", response.status_code)
print("Response:", response.text)
