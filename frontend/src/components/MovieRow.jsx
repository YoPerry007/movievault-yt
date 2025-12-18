import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';

const MovieRow = ({ title, movies }) => {
    const rowRef = useRef(null);

    const scroll = (direction) => {
        const { current } = rowRef;
        if (current) {
            const scrollAmount = direction === 'left' ? -window.innerWidth / 2 : window.innerWidth / 2;
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    if (!movies || movies.length === 0) return null;

    return (
        <div className="mb-8 pl-4 md:pl-10 relative group">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 hover:text-mv-red transition-colors cursor-pointer inline-block">
                {title}
            </h2>

            <div className="relative">
                {/* Left Arrow */}
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-0 bottom-0 z-40 bg-black/50 hover:bg-black/70 w-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-full rounded-r-md"
                >
                    <ChevronLeft className="text-white" />
                </button>

                {/* Scroll Container */}
                <div
                    ref={rowRef}
                    className="flex space-x-4 overflow-x-auto no-scrollbar pb-4 -ml-4 pl-4 md:pl-0"
                >
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>

                {/* Right Arrow */}
                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-0 bottom-0 z-40 bg-black/50 hover:bg-black/70 w-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-full rounded-l-md"
                >
                    <ChevronRight className="text-white" />
                </button>
            </div>
        </div>
    );
};

export default MovieRow;
