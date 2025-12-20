from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes import router

app = FastAPI(
    title="MovieVault API",
    description="Backend for MovieVault SPA",
    version="1.0.0"
)

# CORS Configuration
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "https://movievault-yt.onrender.com",
    "https://movievault-yt.netlify.app", # Replace with your actual Netlify domain
    "*" # Keep for now for fallback, but ideally use specific domains
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Render/Netlify setup often works better with * or explicit lists
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"status": "running", "message": "MovieVault API is live"}

app.include_router(router, prefix="/api")

if __name__ == "__main__":
    import uvicorn
    import os
    port = int(os.environ.get("PORT", 8000))
    # Disable reload in production (when PORT is set)
    is_prod = "PORT" in os.environ
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=not is_prod)
