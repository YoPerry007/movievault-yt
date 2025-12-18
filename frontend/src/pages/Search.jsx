import React, { useEffect, useState } from 'react';
import { moviesApi } from '../api/client';
import MovieGrid from '../components/MovieGrid';
import { Search as SearchIcon } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

const Search = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const initialQuery = searchParams.get('q') || '';

    const [query, setQuery] = useState(initialQuery);
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [debouncedQuery, setDebouncedQuery] = useState(query);

    // Debounce search input
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(query);
        }, 500);

        return () => clearTimeout(timer);
    }, [query]);

    // Update URL when debounced query changes
    useEffect(() => {
        if (debouncedQuery) {
            setSearchParams({ q: debouncedQuery });
        } else {
            setSearchParams({});
        }
    }, [debouncedQuery, setSearchParams]);

    // Fetch results
    useEffect(() => {
        const fetchResults = async () => {
            if (!debouncedQuery.trim()) {
                setResults([]);
                return;
            }

            setLoading(true);
            try {
                const response = await moviesApi.search(debouncedQuery);
                setResults(response.data.results || []);
            } catch (error) {
                console.error("Error searching:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [debouncedQuery]);

    return (
        <div className="min-h-screen bg-mv-black pt-24 px-4">
            <div className="container mx-auto">
                {/* Search Input */}
                <div className="max-w-2xl mx-auto mb-10 relative">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search movies, TV shows..."
                        className="w-full bg-mv-gray text-white text-lg rounded-full py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-mv-red border border-gray-700 placeholder-gray-500"
                        autoFocus
                    />
                    <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={24} />
                </div>

                {loading ? (
                    <div className="flex justify-center mt-20 text-white">Searching...</div>
                ) : (
                    results.length > 0 ? (
                        <MovieGrid title={`Results for "${debouncedQuery}"`} movies={results} />
                    ) : debouncedQuery ? (
                        <div className="text-center text-gray-400 mt-20">No results found for "{debouncedQuery}"</div>
                    ) : (
                        <div className="text-center text-gray-500 mt-20">Type something to search</div>
                    )
                )}
            </div>
        </div>
    );
};

export default Search;
