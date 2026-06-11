import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

try:
    from app.core.llm_client import generate_response
    print("Testing LLM generation...")
    resp = generate_response("What is a healthy breakfast?", "A healthy breakfast contains protein and fiber.")
    print("Response:", resp)
    print("SUCCESS")
except Exception as e:
    print("FAILED:", e)
