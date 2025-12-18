import React, { useEffect, useState } from 'react';
import { moviesApi, initSession } from '../api/client';
import MovieGrid from '../components/MovieGrid';

const Suggested = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSuggested = async () => {
            setLoading(true);
            try {
                await initSession();
                const response = await moviesApi.getSuggestions();
                const results = response.data.results || [];

                // If no suggestions, fallback to popular movies
                if (results.length === 0) {
                    console.log("No suggestions found, fetching popular movies as fallback");
                    const popularResponse = await moviesApi.getPopular();
                    setMovies(popularResponse.data.results || []);
                } else {
                    setMovies(results);
                }
            } catch (error) {
                console.error("Error fetching suggestions:", error);
                // On error, try to fetch popular movies as fallback
                try {
                    const popularResponse = await moviesApi.getPopular();
                    setMovies(popularResponse.data.results || []);
                } catch (fallbackError) {
                    console.error("Error fetching fallback movies:", fallbackError);
                    setMovies([]);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchSuggested();
    }, []);

    if (loading) return <div className="min-h-screen bg-mv-black flex items-center justify-center text-white">Loading...</div>;

    return (
        <div className="min-h-screen bg-mv-black pt-20">
            {movies.length === 0 ? (
                <div className="container mx-auto px-4 py-20 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">No Suggestions Available</h2>
                    <p className="text-gray-400">Start watching movies to get personalized suggestions!</p>
                </div>
            ) : (
                <MovieGrid title="Suggested For You" movies={movies} />
            )}
        </div>
    );
};

export default Suggested;
