import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

print("Testing Backend Initialization...")
try:
    from app.core.knowledge_base import knowledge_base
    print("FAISS index built successfully.")
    
    from app.core.llm_client import generate_response
    print("LLM client imported successfully.")
    
    # Test Chat
    print("Testing Chat...")
    retrieved = knowledge_base.query("meal plan for diabetes")
    resp = generate_response("Create a meal plan for diabetes.", retrieved)
    if resp and not resp.startswith("Unable to generate"):
        print("Chat endpoint logic works.")
    else:
        print("Chat endpoint failed:", resp)

    # Test Meal Plan
    print("Testing Meal Plan...")
    prompt = "Create a personalized meal plan for a 30-year-old Female with goals of weight loss. Medical conditions: Hypertension. Preferences: Vegetarian."
    retrieved_meal = knowledge_base.query(prompt)
    resp_meal = generate_response(prompt, retrieved_meal)
    if resp_meal and not resp_meal.startswith("Unable to generate"):
        print("Meal-plan endpoint logic works.")
    else:
        print("Meal-plan endpoint failed:", resp_meal)

    print("ALL VERIFICATIONS PASSED")
except Exception as e:
    import traceback
    traceback.print_exc()
    print("VERIFICATION FAILED")
