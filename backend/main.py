# backend/main.py - Using NEW Google GenAI SDK
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google import genai
import os

# Create FastAPI app
app = FastAPI()

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Your Gemini API key - Replace with your actual key!
# Option 1: Set directly (for testing)
GEMINI_API_KEY = "AIzaSyD05DHUpF7WXUaJ3Z1I1czTTuLSsFvA2Ck"  # 👈 PUT YOUR REAL API KEY HERE

# Option 2: Or use environment variable (better security)
# GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Initialize the new GenAI client
client = genai.Client(api_key=GEMINI_API_KEY)

class ChatRequest(BaseModel):
    message: str

@app.get("/")
def root():
    return {"message": "AI Chat API with Google Gemini (new SDK)!", "status": "active"}

@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        print(f"📨 Received: {request.message}")
        
        # Generate response using the new SDK
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=request.message
        )
        
        answer = response.text
        print(f"🤖 Response sent")
        return {"response": answer}
        
    except Exception as e:
        print(f"❌ Error: {e}")
        return {"response": f"Error: {str(e)}"}

if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting AI Chat API...")
    print("📍 Server running at: http://localhost:8000")
    
    # Fixed version with reload working properly
    uvicorn.run(
        "main:app",           # ← This fixes the warning
        host="0.0.0.0", 
        port=8000, 
        reload=True
    )