import React, { useEffect, useState } from 'react';
import { moviesApi, initSession } from '../api/client';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';

const Home = () => {
    const [trending, setTrending] = useState([]);
    const [popular, setPopular] = useState([]);
    const [topRated, setTopRated] = useState([]);
    const [upcoming, setUpcoming] = useState([]);
    const [suggested, setSuggested] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                await initSession();

                const [trendRes, popRes, topRes, upRes, sugRes] = await Promise.all([
                    moviesApi.getTrending(),
                    moviesApi.getPopular(),
                    moviesApi.getTopRated(),
                    moviesApi.getUpcoming(),
                    moviesApi.getSuggestions(),
                ]);

                setTrending(trendRes.data.results);
                setPopular(popRes.data.results);
                setTopRated(topRes.data.results);
                setUpcoming(upRes.data.results);
                setSuggested(sugRes.data.results || []);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <div className="h-screen bg-mv-black flex items-center justify-center text-white">Loading...</div>;

    const heroMovie = trending[Math.floor(Math.random() * Math.min(trending.length, 5))];

    return (
        <div className="bg-mv-black min-h-screen pb-20">
            <Hero movie={heroMovie} />

            <div className="-mt-32 relative z-20 space-y-8">
                <MovieRow title="Suggested for You" movies={suggested} />
                <MovieRow title="Trending Now" movies={trending} />
                <MovieRow title="Top Rated" movies={topRated} />
                <MovieRow title="Popular" movies={popular} />
                <MovieRow title="Upcoming" movies={upcoming} />
            </div>
        </div>
    );
};

export default Home;
