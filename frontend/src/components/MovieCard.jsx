import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const IMG_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const MovieCard = ({ movie }) => {
    if (!movie.poster_path) return null;

    return (
        <Link to={`/movie/${movie.id}`} className="block group relative w-[160px] md:w-[200px] flex-shrink-0 transition-transform duration-300 hover:scale-110 hover:z-10 cursor-pointer">
            <div className="rounded-md overflow-hidden shadow-lg aspect-[2/3] bg-mv-gray relative">
                <img
                    src={`${IMG_BASE_URL}${movie.poster_path}`}
                    alt={movie.title || movie.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <h3 className="text-white font-bold text-sm truncate">{movie.title || movie.name}</h3>
                    <div className="flex items-center space-x-1 text-yellow-400 mt-1">
                        <Star size={12} fill="currentColor" />
                        <span className="text-xs font-medium">{movie.vote_average?.toFixed(1)}</span>
                    </div>
                    <div className="flex space-x-2 mt-2">
                        <span className="text-[10px] text-gray-300 border border-gray-500 px-1 rounded">
                            {new Date(movie.release_date || movie.first_air_date || Date.now()).getFullYear()}
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default MovieCard;
