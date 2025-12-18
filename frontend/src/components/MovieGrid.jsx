import React from 'react';
import MovieCard from './MovieCard';

const MovieGrid = ({ title, movies }) => {
    if (!movies || movies.length === 0) {
        return (
            <div className="container mx-auto px-4 py-8">
                <h2 className="text-2xl font-bold mb-6 text-white">{title}</h2>
                <p className="text-gray-400">No items found.</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold mb-6 text-white border-l-4 border-mv-red pl-4">{title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {movies.map((movie) => (
                    <div key={movie.id} className="flex justify-center">
                        <MovieCard movie={movie} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MovieGrid;
