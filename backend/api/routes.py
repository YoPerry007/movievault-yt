from fastapi import APIRouter, HTTPException, Header, Body
from pydantic import BaseModel
from typing import Optional, List
from .services import TMDBService
from .session import SessionManager
import random

router = APIRouter()

class InteractionRequest(BaseModel):
    movie_id: int

@router.get("/trending")
async def get_trending():
    return await TMDBService.get_trending_movies()

@router.get("/popular")
async def get_popular():
    return await TMDBService.get_popular_movies()

@router.get("/top-rated")
async def get_top_rated():
    try:
        return await TMDBService.get_top_rated_movies()
    except Exception as e:
        print(f"Error fetching top-rated movies: {e}")
        # Return empty results structure on error
        return {"results": [], "page": 1, "total_pages": 0, "total_results": 0}

@router.get("/upcoming")
async def get_upcoming():
    try:
        return await TMDBService.get_upcoming_movies()
    except Exception as e:
        print(f"Error fetching upcoming movies: {e}")
        # Return empty results structure on error
        return {"results": [], "page": 1, "total_pages": 0, "total_results": 0}

@router.get("/tv/popular")
async def get_tv_popular():
    return await TMDBService.get_tv_popular()

@router.get("/movie/{movie_id}")
async def get_movie_details(movie_id: int):
    try:
        return await TMDBService.get_movie_details(movie_id)
    except Exception as e:
        raise HTTPException(status_code=404, detail="Movie not found")

@router.get("/search")
async def search(query: str):
    if not query:
        raise HTTPException(status_code=400, detail="Query parameter is required")
    return await TMDBService.search_multi(query)

# Session endpoints

@router.post("/session/init")
async def init_session():
    """Creates a new session and returns the ID."""
    session_id = SessionManager.create_session()
    return {"session_id": session_id}

@router.post("/user/session/interactions")
async def record_interaction(
    x_session_id: Optional[str] = Header(None),
    interaction: InteractionRequest = Body(...)
):
    if not x_session_id:
        # If no session provided, just ignore or create one implicitly (but better to enforce frontend to init)
        raise HTTPException(status_code=400, detail="X-Session-ID header required")
    
    SessionManager.record_interaction(x_session_id, interaction.movie_id)
    return {"status": "success", "session_id": x_session_id}

@router.get("/user/session/suggestions")
async def get_suggestions(x_session_id: Optional[str] = Header(None)):
    if not x_session_id:
        # Fallback to trending if no session
        return await TMDBService.get_trending_movies()

    viewed_ids = SessionManager.get_viewed_movies(x_session_id)
    
    if not viewed_ids:
        # Fallback to trending if session is empty
        return await TMDBService.get_trending_movies()

    # Simple algorithm: Take the last viewed movie and get recommendations
    # If we have multiple, maybe pick one at random to vary suggestions
    target_movie_id = viewed_ids[-1]
    
    try:
        # Fetch recommendations for the last viewed movie
        data = await TMDBService.get_recommendations(target_movie_id)
        
        # If recommendations are empty/low, fallback to popular
        if not data.get("results"):
             return await TMDBService.get_popular_movies()
             
        return data
    except:
        # Fallback on error
        return await TMDBService.get_popular_movies()
