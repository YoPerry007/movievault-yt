import React, { useEffect, useState } from 'react';
import { moviesApi } from '../api/client';
import MovieGrid from '../components/MovieGrid';
import { ChevronDown } from 'lucide-react';

const Movies = () => {
    const [movies, setMovies] = useState([]);
    const [allMovies, setAllMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedGenre, setSelectedGenre] = useState('all');
    const [sortBy, setSortBy] = useState('popular');

    const genres = [
        { id: 'all', name: 'All Genres' },
        { id: 28, name: 'Action' },
        { id: 35, name: 'Comedy' },
        { id: 18, name: 'Drama' },
        { id: 27, name: 'Horror' },
        { id: 878, name: 'Sci-Fi' },
        { id: 16, name: 'Animation' },
        { id: 10749, name: 'Romance' },
    ];

    useEffect(() => {
        const fetchMovies = async () => {
            setLoading(true);
            try {
                const response = await moviesApi.getPopular();
                const moviesList = response.data.results || [];
                setAllMovies(moviesList);
                setMovies(moviesList);
            } catch (error) {
                console.error("Error fetching movies:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    useEffect(() => {
        let filtered = [...allMovies];

        // Filter by genre
        if (selectedGenre !== 'all') {
            filtered = filtered.filter(movie =>
                movie.genre_ids && movie.genre_ids.includes(parseInt(selectedGenre))
            );
        }

        // Sort movies
        if (sortBy === 'rating') {
            filtered.sort((a, b) => b.vote_average - a.vote_average);
        } else if (sortBy === 'latest') {
            filtered.sort((a, b) => new Date(b.release_date) - new Date(a.release_date));
        }
        // 'popular' is already sorted by default

        setMovies(filtered);
    }, [selectedGenre, sortBy, allMovies]);

    if (loading) return <div className="min-h-screen bg-mv-black flex items-center justify-center text-white">Loading...</div>;

    return (
        <div className="min-h-screen bg-mv-black pt-20">
            <div className="container mx-auto px-4 py-6">
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    {/* Genre Filter */}
                    <div className="relative flex-1 sm:flex-initial">
                        <label className="block text-sm text-gray-400 mb-2">Genre</label>
                        <div className="relative">
                            <select
                                value={selectedGenre}
                                onChange={(e) => setSelectedGenre(e.target.value)}
                                className="w-full sm:w-48 bg-mv-dark text-white px-4 py-2 pr-10 rounded-lg border border-mv-gray appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-mv-red transition-all"
                            >
                                {genres.map(genre => (
                                    <option key={genre.id} value={genre.id}>
                                        {genre.name}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                        </div>
                    </div>

                    {/* Sort Filter */}
                    <div className="relative flex-1 sm:flex-initial">
                        <label className="block text-sm text-gray-400 mb-2">Sort By</label>
                        <div className="relative">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="w-full sm:w-48 bg-mv-dark text-white px-4 py-2 pr-10 rounded-lg border border-mv-gray appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-mv-red transition-all"
                            >
                                <option value="popular">Popular</option>
                                <option value="rating">Top Rated</option>
                                <option value="latest">Latest</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                        </div>
                    </div>

                    {/* Results Count */}
                    <div className="flex items-end">
                        <p className="text-gray-400 text-sm">
                            {movies.length} {movies.length === 1 ? 'movie' : 'movies'} found
                        </p>
                    </div>
                </div>

                {/* Movie Grid */}
                {movies.length === 0 ? (
                    <div className="text-center py-20">
                        <h3 className="text-2xl font-bold text-white mb-2">No movies found</h3>
                        <p className="text-gray-400">Try adjusting your filters</p>
                    </div>
                ) : (
                    <MovieGrid title="Popular Movies" movies={movies} />
                )}
            </div>
        </div>
    );
};

export default Movies;
