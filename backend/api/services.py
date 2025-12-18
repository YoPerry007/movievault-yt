import httpx
import os
from dotenv import load_dotenv
from cachetools import TTLCache

load_dotenv()

TMDB_BASE_URL = "https://api.themoviedb.org/3"
TMDB_API_TOKEN = os.getenv("TMDB_API_TOKEN")

if not TMDB_API_TOKEN:
    raise ValueError("TMDB_API_TOKEN is not set in environment variables")

HEADERS = {
    "Authorization": f"Bearer {TMDB_API_TOKEN}",
    "accept": "application/json"
}

# Cache for 5 minutes (300 seconds), max 100 items
cache = TTLCache(maxsize=100, ttl=300)

class TMDBService:
    @staticmethod
    async def fetch_from_tmdb(endpoint: str, params: dict = None):
        if params is None:
            params = {}
            
        url = f"{TMDB_BASE_URL}{endpoint}"
        
        # Simple caching key based on url and sorted params
        cache_key = f"{url}?{sorted(params.items())}"
        if cache_key in cache:
            return cache[cache_key]

        try:
            async with httpx.AsyncClient() as client:
                response = await client.get(url, headers=HEADERS, params=params, timeout=10.0)
                response.raise_for_status()
                data = response.json()
                
                cache[cache_key] = data
                return data
        except httpx.HTTPStatusError as e:
            print(f"HTTP error fetching {endpoint}: {e.response.status_code} - {e.response.text}")
            raise
        except httpx.RequestError as e:
            print(f"Request error fetching {endpoint}: {str(e)}")
            raise
        except Exception as e:
            print(f"Unexpected error fetching {endpoint}: {str(e)}")
            raise

    @staticmethod
    async def get_trending_movies():
        return await TMDBService.fetch_from_tmdb("/trending/movie/day")

    @staticmethod
    async def get_popular_movies():
        return await TMDBService.fetch_from_tmdb("/movie/popular")

    @staticmethod
    async def get_top_rated_movies():
        return await TMDBService.fetch_from_tmdb("/movie/top_rated")

    @staticmethod
    async def get_upcoming_movies():
        return await TMDBService.fetch_from_tmdb("/movie/upcoming")

    @staticmethod
    async def get_movie_details(movie_id: int):
        return await TMDBService.fetch_from_tmdb(f"/movie/{movie_id}", params={"append_to_response": "credits,similar,videos"})

    @staticmethod
    async def get_tv_popular():
        return await TMDBService.fetch_from_tmdb("/tv/popular")

    @staticmethod
    async def search_multi(query: str):
        return await TMDBService.fetch_from_tmdb("/search/multi", params={"query": query, "include_adult": "false"})

    @staticmethod
    async def get_recommendations(movie_id: int):
         return await TMDBService.fetch_from_tmdb(f"/movie/{movie_id}/recommendations")
