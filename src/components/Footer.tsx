import React from 'react';
import { Heart, Instagram, Facebook, Mail } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';

const Footer: React.FC = () => {
    const { weddingData } = useWedding();

    return (
        <footer className="relative overflow-hidden bg-gradient-to-br from-forest-900 via-forest-800 to-brown-900 text-white">
            {/* Decorative Top Wave */}
            <div className="absolute top-0 left-0 right-0">
                <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                    <path d="M0 0L60 8C120 16 240 32 360 37.3C480 43 600 37 720 32C840 27 960 21 1080 21.3C1200 21 1320 27 1380 29.3L1440 32V0H1380C1320 0 1200 0 1080 0C960 0 840 0 720 0C600 0 480 0 360 0C240 0 120 0 60 0H0Z" fill="#fdfaf7" />
                </svg>
            </div>

            <div className="relative z-10 py-16 px-4">
                <div className="max-w-5xl mx-auto">
                    {/* Heart Icon */}
                    <div className="text-center mb-8 animate-fade-in">
                        <div className="inline-flex items-center justify-center w-20 h-20 border-4 border-gold-400/50 rounded-full bg-gradient-to-br from-gold-400/20 to-tan-400/20 backdrop-blur-sm animate-pulse-slow">
                            <Heart className="text-gold-300 fill-gold-300" size={32} />
                        </div>
                    </div>

                    {/* Couple Names */}
                    <h3 className="font-serif text-4xl md:text-5xl font-bold text-center mb-6 text-white animate-slide-up">
                        {weddingData.brideName}
                        <span className="text-gold-400 mx-4">❤</span>
                        {weddingData.groomName}
                    </h3>

                    {/* Wedding Date */}
                    <p className="text-emerald-200 text-xl text-center mb-8 font-serif animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        {new Date(weddingData.weddingDate).toLocaleDateString('id-ID', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </p>

                    {/* Decorative Line */}
                    <div className="flex items-center justify-center my-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <div className="h-px w-24 bg-gradient-to-r from-transparent to-gold-400"></div>
                        <div className="mx-4 w-2 h-2 bg-gold-400 rounded-full"></div>
                        <div className="h-px w-24 bg-gradient-to-l from-transparent to-gold-400"></div>
                    </div>

                    {/* Thank You Message */}
                    <div className="max-w-3xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center shadow-xl">
                            <p className="text-emerald-100 text-lg leading-relaxed italic font-serif">
                                "Terima kasih telah menjadi bagian dari hari istimewa kami.
                                Doa dan kehadiran Anda adalah hadiah terindah bagi kami."
                            </p>
                        </div>
                    </div>

                    {/* Social Media Links */}
                    <div className="flex justify-center gap-6 mb-10 animate-scale-in" style={{ animationDelay: '0.4s' }}>
                        <a
                            href="#"
                            className="group w-14 h-14 border-2 border-gold-400/50 rounded-full flex items-center justify-center hover:bg-gold-400 hover:border-gold-400 transition-all duration-300 hover:scale-110"
                            aria-label="Instagram"
                        >
                            <Instagram size={24} className="text-emerald-200 group-hover:text-forest-900 transition-colors" />
                        </a>
                        <a
                            href="#"
                            className="group w-14 h-14 border-2 border-gold-400/50 rounded-full flex items-center justify-center hover:bg-gold-400 hover:border-gold-400 transition-all duration-300 hover:scale-110"
                            aria-label="Facebook"
                        >
                            <Facebook size={24} className="text-emerald-200 group-hover:text-forest-900 transition-colors" />
                        </a>
                        <a
                            href="#"
                            className="group w-14 h-14 border-2 border-gold-400/50 rounded-full flex items-center justify-center hover:bg-gold-400 hover:border-gold-400 transition-all duration-300 hover:scale-110"
                            aria-label="Email"
                        >
                            <Mail size={24} className="text-emerald-200 group-hover:text-forest-900 transition-colors" />
                        </a>
                    </div>

                    {/* Copyright */}
                    <div className="border-t border-gold-400/30 pt-8 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                        <p className="text-emerald-300 text-center text-sm md:text-base">
                            © {new Date().getFullYear()} Wedding Invitation
                        </p>
                        <p className="text-emerald-400 text-center text-sm mt-2">
                            Made with <Heart className="inline w-4 h-4 text-red-400 fill-red-400 animate-pulse" /> for our special day
                        </p>
                    </div>
                </div>
            </div>

            {/* Background Decorative Elements */}
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-500/10 rounded-full filter blur-3xl -translate-x-1/2 translate-y-1/2"></div>
            <div className="absolute top-1/2 right-0 w-64 h-64 bg-forest-500/10 rounded-full filter blur-3xl translate-x-1/2"></div>
        </footer>
    );
};

export default Footer;