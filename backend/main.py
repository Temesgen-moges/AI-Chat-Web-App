# backend/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google import genai
import os
from dotenv import load_dotenv   # ← Added this

# Load .env file at the very beginning
load_dotenv()

# Create FastAPI app
app = FastAPI(title="AI Chat API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ====================== API KEY ======================
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise ValueError("❌ GEMINI_API_KEY not found! Please check your .env file.")

print("✅ Gemini API Key loaded successfully from .env")

# Initialize Gemini client
client = genai.Client(api_key=GEMINI_API_KEY)

# ====================== Models ======================
class ChatRequest(BaseModel):
    message: str

# ====================== Routes ======================
@app.get("/")
def root():
    return {
        "message": "AI Chat API is running ✅",
        "status": "active",
        "model": "gemini-2.5-flash"
    }

@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        print(f"📨 Received: {request.message}")
        
        response = client.models.generate_content(
            model="gemini-2.5-flash",      # Stable and good model
            contents=request.message
        )
        
        answer = response.text
        
        print("✅ Response generated")
        return {"response": answer}
        
    except Exception as e:
        print(f"❌ Error: {e}")
        return {"response": f"Sorry, I encountered an error. Please try again."}

# ====================== Run Server ======================
if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting AI Chat API with Gemini...")
    print("📍 Server running at: http://localhost:8000")
    
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )