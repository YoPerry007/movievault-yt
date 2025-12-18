import React, { useState } from 'react';
import { AlertCircle } from 'lucide-react';

const VideoPlayer = ({ tmdbId, type = 'movie', season = 1, episode = 1 }) => {
    const [server, setServer] = useState(1);
    const [hasError, setHasError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const getUrl = () => {
        switch (server) {
            case 1:
                return type === 'movie'
                    ? `https://vidsrc.xyz/embed/movie/${tmdbId}`
                    : `https://vidsrc.xyz/embed/tv/${tmdbId}/${season}/${episode}`;
            case 2:
                return type === 'movie'
                    ? `https://embed.su/embed/movie/${tmdbId}`
                    : `https://embed.su/embed/tv/${tmdbId}/${season}/${episode}`;
            case 3:
                // Fallback or alternate
                return type === 'movie'
                    ? `https://vidsrc.to/embed/movie/${tmdbId}`
                    : `https://vidsrc.to/embed/tv/${tmdbId}/${season}/${episode}`;
            default:
                return `https://vidsrc.xyz/embed/movie/${tmdbId}`;
        }
    };

    const handleServerChange = (num) => {
        setServer(num);
        setHasError(false);
        setIsLoading(true);
    };

    return (
        <div className="w-full bg-black rounded-xl overflow-hidden shadow-2xl border border-mv-gray">
            <div className="relative pt-[56.25%]">
                {hasError ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-mv-dark text-white p-6">
                        <AlertCircle size={48} className="text-mv-red mb-4" />
                        <h3 className="text-xl font-bold mb-2">Playback Error</h3>
                        <p className="text-gray-400 text-center mb-4">
                            The current server is unavailable. Try switching to another server.
                        </p>
                        <p className="text-xs text-gray-500 text-center">
                            Note: Video playback relies on third-party services which may be temporarily unavailable.
                        </p>
                    </div>
                ) : (
                    <>
                        {isLoading && (
                            <div className="absolute inset-0 flex items-center justify-center bg-mv-dark">
                                <div className="text-white">Loading player...</div>
                            </div>
                        )}
                        <iframe
                            key={`${server}-${tmdbId}`}
                            src={getUrl()}
                            className="absolute top-0 left-0 w-full h-full"
                            frameBorder="0"
                            allowFullScreen
                            allow="autoplay; encrypted-media"
                            title="Video Player"
                            onLoad={() => setIsLoading(false)}
                            onError={() => {
                                setHasError(true);
                                setIsLoading(false);
                            }}
                        />
                    </>
                )}
            </div>
            <div className="p-4 flex space-x-4 bg-mv-dark/50">
                <span className="text-gray-400 text-sm py-1">Server:</span>
                {[1, 2, 3].map((num) => (
                    <button
                        key={num}
                        onClick={() => handleServerChange(num)}
                        className={`px-3 py-1 rounded text-sm transition-colors ${server === num
                            ? 'bg-mv-red text-white'
                            : 'bg-mv-gray text-gray-300 hover:bg-gray-700'
                            }`}
                    >
                        Server {num}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default VideoPlayer;
