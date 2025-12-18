from typing import List, Dict
import uuid

# In-memory storage for sessions
# Format: { session_id: { "viewed_movies": [movie_id, ...] } }
_sessions: Dict[str, Dict] = {}

class SessionManager:
    @staticmethod
    def create_session() -> str:
        session_id = str(uuid.uuid4())
        _sessions[session_id] = {"viewed_movies": []}
        return session_id

    @staticmethod
    def get_session(session_id: str):
        return _sessions.get(session_id)

    @staticmethod
    def record_interaction(session_id: str, movie_id: int):
        if session_id not in _sessions:
            _sessions[session_id] = {"viewed_movies": []}
        
        # Avoid duplicates, keep most recent at the end
        if movie_id in _sessions[session_id]["viewed_movies"]:
            _sessions[session_id]["viewed_movies"].remove(movie_id)
        
        _sessions[session_id]["viewed_movies"].append(movie_id)
        
        # Keep only last 10 interactions to avoid growing too large
        if len(_sessions[session_id]["viewed_movies"]) > 10:
             _sessions[session_id]["viewed_movies"] = _sessions[session_id]["viewed_movies"][-10:]

    @staticmethod
    def get_viewed_movies(session_id: str) -> List[int]:
        return _sessions.get(session_id, {}).get("viewed_movies", [])
