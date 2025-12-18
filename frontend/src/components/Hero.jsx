import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Info } from 'lucide-react';

const IMG_BASE_URL = 'https://image.tmdb.org/t/p/original';

const Hero = ({ movie }) => {
    if (!movie) return <div className="h-[70vh] bg-mv-black animate-pulse"></div>;

    return (
        <div className="relative h-[80vh] w-full text-white">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={`${IMG_BASE_URL}${movie.backdrop_path}`}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                />
                {/* Gradients */}
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-mv-black via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-center px-4 md:px-12 container mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold mb-4 max-w-2xl leading-tight">
                    {movie.title || movie.name}
                </h1>

                <p className="text-gray-300 text-sm md:text-lg mb-6 max-w-lg line-clamp-3">
                    {movie.overview}
                </p>

                <div className="flex space-x-4">
                    <Link
                        to={`/movie/${movie.id}`}
                        className="flex items-center px-6 py-3 bg-white text-black rounded font-bold hover:bg-opacity-80 transition-colors"
                    >
                        <Play className="w-5 h-5 mr-2" fill="currentColor" />
                        Play
                    </Link>
                    <Link
                        to={`/movie/${movie.id}`}
                        className="flex items-center px-6 py-3 bg-gray-500/70 text-white rounded font-bold hover:bg-gray-500/50 transition-colors backdrop-blur-sm"
                    >
                        <Info className="w-5 h-5 mr-2" />
                        More Info
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Hero;
