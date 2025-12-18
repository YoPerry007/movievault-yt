import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { moviesApi } from '../api/client';
import VideoPlayer from '../components/VideoPlayer';
import MovieRow from '../components/MovieRow';
import { Star, Calendar, Clock } from 'lucide-react';

const IMG_BASE_URL = 'https://image.tmdb.org/t/p/original';

const Details = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [similar, setSimilar] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            setLoading(true);
            window.scrollTo(0, 0);
            try {
                const response = await moviesApi.getDetails(id);
                setMovie(response.data);
                setSimilar(response.data.similar?.results || []);

                // Record interaction
                await moviesApi.recordInteraction(Number(id));
            } catch (error) {
                console.error("Error fetching details:", error);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchDetails();
    }, [id]);

    if (loading) return <div className="h-screen bg-mv-black flex items-center justify-center text-white">Loading...</div>;
    if (!movie) return <div className="h-screen bg-mv-black text-white text-center pt-20">Movie not found</div>;

    return (
        <div className="bg-mv-black min-h-screen text-white">
            {/* Backdrop */}
            <div className="relative h-[60vh]">
                <img
                    src={`${IMG_BASE_URL}${movie.backdrop_path}`}
                    alt={movie.title}
                    className="w-full h-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mv-black via-mv-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 p-8 container mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">{movie.title}</h1>

                    <div className="flex items-center space-x-6 text-sm md:text-base mb-6">
                        <span className="flex items-center text-yellow-400 font-bold">
                            <Star className="w-4 h-4 mr-1" fill="currentColor" />
                            {movie.vote_average.toFixed(1)}
                        </span>
                        <span className="flex items-center text-gray-300">
                            <Calendar className="w-4 h-4 mr-1" />
                            {movie.release_date.split('-')[0]}
                        </span>
                        <span className="flex items-center text-gray-300">
                            <Clock className="w-4 h-4 mr-1" />
                            {movie.runtime}m
                        </span>
                        <div className="flex space-x-2">
                            {movie.genres.map(g => (
                                <span key={g.id} className="border border-gray-600 px-2 py-0.5 rounded text-xs text-gray-300">
                                    {g.name}
                                </span>
                            ))}
                        </div>
                    </div>

                    <p className="max-w-2xl text-gray-300 text-lg leading-relaxed mb-8 hidden md:block">
                        {movie.overview}
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8 space-y-12">
                {/* Video Player Section */}
                <section>
                    <h2 className="text-2xl font-bold mb-6 border-l-4 border-mv-red pl-4">Watch Now</h2>
                    <VideoPlayer tmdbId={id} type="movie" />
                </section>

                {/* Mobile Overview (visible only on small screens) */}
                <section className="md:hidden">
                    <h3 className="text-xl font-bold mb-2">Overview</h3>
                    <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
                </section>

                {/* Similar Movies */}
                <section>
                    <MovieRow title="More Like This" movies={similar} />
                </section>
            </div>
        </div>
    );
};

export default Details;
