import React, { useState, useEffect } from 'react';
import { Heart, Leaf, ChevronDown } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';

const Hero: React.FC = () => {
    const { weddingData } = useWedding();
    const [scrollY, setScrollY] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Parallax */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1920')`,
                    transform: `translateY(${scrollY * 0.5}px)`,
                }}
            />

            {/* Gradient Overlay */}
            <div className="gradient-overlay" />

            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <Leaf
                    className="absolute top-20 left-10 text-gold-400/20 float-element"
                    size={120}
                    style={{ animationDelay: '0s' }}
                />
                <Leaf
                    className="absolute top-32 right-16 text-sage-400/20 float-element"
                    size={100}
                    style={{ animationDelay: '2s', transform: 'rotate(180deg)' }}
                />
                <Leaf
                    className="absolute bottom-32 left-20 text-tan-400/20 float-element"
                    size={90}
                    style={{ animationDelay: '1s', transform: 'rotate(45deg)' }}
                />
                <Leaf
                    className="absolute bottom-20 right-24 text-gold-400/20 float-element"
                    size={110}
                    style={{ animationDelay: '3s', transform: 'rotate(270deg)' }}
                />
            </div>

            {/* Main Content */}
            <div className={`relative z-10 text-center px-4 max-w-5xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

                {/* Opening Text */}
                <div className="mb-8 animate-fade-in">
                    <p className="text-gold-300 text-lg md:text-xl font-serif italic tracking-widest">
                        The Wedding of
                    </p>
                </div>

                {/* Couple Names with Ornament */}
                <div className="mb-12 animate-scale-in">
                    {/* Bride Name - DYNAMIC! */}
                    <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-tan-50 mb-6 drop-shadow-2xl">
                        {weddingData.brideName}
                    </h1>

                    {/* Heart Ornament */}
                    <div className="flex items-center justify-center my-8">
                        <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-gold-400"></div>
                        <div className="mx-6 p-4 bg-gradient-to-br from-gold-400/30 to-tan-400/30 backdrop-blur-sm rounded-full border-2 border-gold-300/50 animate-pulse-slow">
                            <Heart className="text-gold-300 fill-gold-300" size={32} />
                        </div>
                        <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-gold-400"></div>
                    </div>

                    {/* Groom Name - DYNAMIC! */}
                    <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-tan-50 drop-shadow-2xl">
                        {weddingData.groomName}
                    </h1>
                </div>

                {/* Wedding Date Card - DYNAMIC! */}
                <div className="glass-card p-8 md:p-12 max-w-2xl mx-auto mb-12 animate-slide-up">
                    <div className="mb-4">
                        <p className="text-forest-700 font-semibold text-lg md:text-xl mb-2 tracking-wide">
                            Dengan memohon rahmat dan ridho Allah SWT
                        </p>
                        <p className="text-brown-600 text-base md:text-lg">
                            Kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami
                        </p>
                    </div>

                    <div className="divider-ornament my-6">
                        <div className="w-12 h-12 flex items-center justify-center">
                            <div className="w-2 h-2 bg-gold-500 rounded-full"></div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <p className="font-serif text-3xl md:text-4xl font-bold text-forest-800">
                            {new Date(weddingData.weddingDate).toLocaleDateString('id-ID', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </p>
                        <p className="text-gold-700 text-xl md:text-2xl font-semibold">
                            {weddingData.ceremonyTime}
                        </p>
                        <p className="text-brown-700 text-lg md:text-xl font-medium">
                            📍 {weddingData.venue}
                        </p>
                    </div>
                </div>

                {/* Islamic Quote */}
                <div className="max-w-3xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                    <p className="text-tan-100 text-base md:text-lg italic font-serif leading-relaxed">
                        "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu
                        pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya"
                    </p>
                    <p className="text-gold-300 font-semibold mt-3 text-sm md:text-base">
                        - QS. Ar-Rum: 21 -
                    </p>
                </div>

                {/* Scroll Indicator */}
                <div className="animate-bounce mt-12">
                    <ChevronDown className="text-gold-300 mx-auto" size={40} />
                    <p className="text-tan-200 text-sm mt-2">Scroll untuk melihat detail</p>
                </div>
            </div>

            {/* Bottom Decorative Wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                    <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#fdfaf7" />
                </svg>
            </div>
        </section>
    );
};

export default Hero;