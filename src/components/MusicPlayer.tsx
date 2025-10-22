import React, { useState, useRef, useEffect } from 'react';
import { Music, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';

const MusicPlayer: React.FC = () => {
    const { weddingData } = useWedding();
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [volume, setVolume] = useState(0.5);
    const [isMinimized, setIsMinimized] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);


    if (!weddingData.musicUrl) {
        return null;
    }

    useEffect(() => {
        if (audioRef.current && weddingData.musicUrl) {
            audioRef.current.volume = volume;

            // Try auto-play langsung
            const tryAutoPlay = async () => {
                try {
                    await audioRef.current?.play();
                    setIsPlaying(true);
                    console.log('Music auto-playing successfully!');
                } catch (error) {
                    console.log('Autoplay blocked by browser. Will play after user interaction.');

                    // Fallback: Auto-play after user interaction
                    const playOnInteraction = () => {
                        audioRef.current?.play().then(() => {
                            setIsPlaying(true);
                        }).catch(console.error);

                        // Remove listeners after first interaction
                        document.removeEventListener('click', playOnInteraction);
                        document.removeEventListener('touchstart', playOnInteraction);
                        document.removeEventListener('keydown', playOnInteraction);
                    };

                    document.addEventListener('click', playOnInteraction);
                    document.addEventListener('touchstart', playOnInteraction);
                    document.addEventListener('keydown', playOnInteraction);
                }
            };

            // Small delay to ensure audio element is ready
            const timer = setTimeout(tryAutoPlay, 100);

            return () => clearTimeout(timer);
        }
    }, [weddingData.musicUrl, volume]);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = parseFloat(e.target.value);
        setVolume(newVolume);
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
            if (newVolume === 0) {
                setIsMuted(true);
            } else if (isMuted) {
                setIsMuted(false);
                audioRef.current.muted = false;
            }
        }
    };

    return (
        <>
            {/* Audio Element */}
            <audio
                ref={audioRef}
                src={weddingData.musicUrl}
                loop
                preload="auto"
                autoPlay
                muted={false}
            />

            {/* Minimized Floating Button */}
            {isMinimized && (
                <button
                    onClick={() => setIsMinimized(false)}
                    className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-gradient-to-br from-forest-700 to-forest-800 rounded-full shadow-2xl flex items-center justify-center border-4 border-gold-400 hover:scale-110 transition-all duration-300 animate-fade-in"
                >
                    <Music className="text-tan-100" size={28} />
                    {isPlaying && (
                        <span className="absolute w-16 h-16 border-4 border-gold-400 rounded-full animate-ping opacity-75"></span>
                    )}
                </button>
            )}

            {/* Main Vinyl Player */}
            {!isMinimized && (
                <div className="fixed bottom-8 right-8 z-50 animate-scale-in">
                    {/* Close/Minimize Button */}
                    <button
                        onClick={() => setIsMinimized(true)}
                        className="absolute -top-3 -right-3 z-10 w-8 h-8 bg-forest-900 rounded-full flex items-center justify-center text-tan-100 hover:bg-forest-700 transition-colors shadow-lg border-2 border-gold-400"
                    >
                        ✕
                    </button>

                    {/* Vinyl Player Card */}
                    <div className="bg-gradient-to-br from-brown-900 via-brown-800 to-forest-900 rounded-3xl shadow-2xl p-6 border-4 border-gold-400/50 backdrop-blur-sm">
                        {/* Song Info */}
                        <div className="text-center mb-4">
                            <p className="text-tan-100 font-serif text-lg font-bold">
                                Background Music
                            </p>
                            <p className="text-tan-300 text-sm">
                                Wedding Soundtrack
                            </p>
                        </div>

                        {/* Vinyl Record Container */}
                        <div className="relative w-48 h-48 mx-auto mb-4">
                            {/* Vinyl Record - PIRINGAN HITAM MUTER! */}
                            <div
                                className={`absolute inset-0 rounded-full transition-all duration-300 ${isPlaying ? 'vinyl-spinning' : ''
                                    }`}
                            >
                                {/* Outer Ring - Black Vinyl */}
                                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-900 via-black to-gray-800 shadow-2xl">
                                    {/* Grooves Effect - Alur Piringan */}
                                    <div className="absolute inset-2 rounded-full border-2 border-gray-700/30"></div>
                                    <div className="absolute inset-4 rounded-full border-2 border-gray-700/20"></div>
                                    <div className="absolute inset-6 rounded-full border-2 border-gray-700/10"></div>
                                    <div className="absolute inset-8 rounded-full border-2 border-gray-700/10"></div>
                                    <div className="absolute inset-10 rounded-full border-2 border-gray-700/10"></div>
                                    <div className="absolute inset-12 rounded-full border-2 border-gray-700/10"></div>
                                </div>

                                {/* Center Label - Label Tengah Gold */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600 shadow-xl flex items-center justify-center border-4 border-gold-700">
                                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-tan-50 to-tan-100 flex items-center justify-center">
                                            <Music className="text-forest-800" size={24} />
                                        </div>
                                    </div>
                                </div>

                                {/* Reflection Effect - Efek Kilau */}
                                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/10 via-transparent to-transparent opacity-50"></div>
                            </div>

                            {/* Tone Arm - JARUM PIRINGAN HITAM */}
                            <div
                                className={`absolute top-8 -right-8 w-24 h-1 bg-gradient-to-r from-brown-400 to-brown-600 origin-right transition-transform duration-1000 ${isPlaying ? 'rotate-[-25deg]' : 'rotate-0'
                                    }`}
                                style={{ transformOrigin: 'right center' }}
                            >
                                {/* Arm Base */}
                                <div className="absolute -right-2 -top-2 w-6 h-6 rounded-full bg-gradient-to-br from-brown-500 to-brown-700 shadow-lg"></div>
                                {/* Needle Tip */}
                                <div className="absolute -left-1 -top-1 w-3 h-3 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 shadow-md"></div>
                            </div>

                            {/* Play/Pause Button Overlay */}
                            <button
                                onClick={togglePlay}
                                className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/40 rounded-full transition-all duration-300 group"
                            >
                                <div className="w-16 h-16 bg-forest-800/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 border-4 border-gold-400">
                                    {isPlaying ? (
                                        <Pause className="text-tan-100" size={28} />
                                    ) : (
                                        <Play className="text-tan-100 ml-1" size={28} />
                                    )}
                                </div>
                            </button>
                        </div>

                        {/* Controls */}
                        <div className="space-y-3">
                            {/* Volume Control */}
                            <div className="flex items-center gap-3 bg-forest-900/50 rounded-full px-4 py-3 backdrop-blur-sm">
                                <button
                                    onClick={toggleMute}
                                    className="text-tan-100 hover:text-gold-400 transition-colors"
                                >
                                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                                </button>

                                <input
                                    type="range"
                                    min="0"
                                    max="1"
                                    step="0.01"
                                    value={volume}
                                    onChange={handleVolumeChange}
                                    className="flex-1 h-2 bg-forest-700 rounded-lg appearance-none cursor-pointer vinyl-slider"
                                    style={{
                                        background: `linear-gradient(to right, #ebb055 0%, #ebb055 ${volume * 100}%, #2b4f35 ${volume * 100}%, #2b4f35 100%)`
                                    }}
                                />

                                <span className="text-tan-100 text-sm font-medium min-w-[40px] text-right">
                                    {Math.round(volume * 100)}%
                                </span>
                            </div>

                            {/* Play/Pause Button */}
                            <button
                                onClick={togglePlay}
                                className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-forest-900 font-bold py-3 rounded-full transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                            >
                                {isPlaying ? (
                                    <>
                                        <Pause size={20} />
                                        <span>Pause Music</span>
                                    </>
                                ) : (
                                    <>
                                        <Play size={20} />
                                        <span>Play Music</span>
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Status Indicator */}
                        <div className="mt-3 text-center">
                            {isPlaying ? (
                                <p className="text-green-400 text-sm flex items-center justify-center gap-2">
                                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                    Now Playing
                                </p>
                            ) : (
                                <p className="text-tan-400 text-sm">Paused</p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Mobile Bottom Bar */}
            <div className="fixed bottom-0 left-0 right-0 md:hidden z-40 bg-gradient-to-r from-forest-900 to-forest-800 border-t-2 border-gold-400/30 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Music className="text-gold-400" size={20} />
                    <span className="text-tan-100 text-sm font-medium">Background Music</span>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={toggleMute}
                        className="text-tan-100 hover:text-gold-400 transition-colors p-2"
                        aria-label={isMuted ? 'Unmute' : 'Mute'}
                    >
                        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                    </button>

                    <button
                        onClick={togglePlay}
                        className="bg-forest-700 hover:bg-forest-600 rounded-full p-2 transition-colors"
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                    >
                        {isPlaying ? (
                            <Pause className="text-tan-100" size={20} />
                        ) : (
                            <Play className="text-tan-100" size={20} />
                        )}
                    </button>
                </div>
            </div>

            {/* Custom CSS - ANIMASI MUTER! */}
            <style>{`
                @keyframes vinyl-spin {
                    from {
                        transform: rotate(0deg);
                    }
                    to {
                        transform: rotate(360deg);
                    }
                }
                
                .vinyl-spinning {
                    animation: vinyl-spin 3s linear infinite;
                }

                /* Custom Slider Styling */
                .vinyl-slider::-webkit-slider-thumb {
                    appearance: none;
                    width: 16px;
                    height: 16px;
                    background: #ebb055;
                    border-radius: 50%;
                    cursor: pointer;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.3);
                }

                .vinyl-slider::-moz-range-thumb {
                    width: 16px;
                    height: 16px;
                    background: #ebb055;
                    border-radius: 50%;
                    cursor: pointer;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.3);
                    border: none;
                }
            `}</style>
        </>
    );
};

export default MusicPlayer;