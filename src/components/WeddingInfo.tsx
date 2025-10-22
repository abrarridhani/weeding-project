import React from 'react';
import { MapPin, Clock, Calendar, Navigation } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';

const WeddingInfo: React.FC = () => {
    const { weddingData } = useWedding(); // ← Baca dari Context!

    const handleOpenMaps = (): void => {
        window.open(weddingData.mapsLink, '_blank');
    };

    return (
        <section className="py-20 px-4 bg-gradient-to-br from-white via-tan-50/50 to-sage-50/50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-96 h-96 bg-forest-200/20 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-200/20 rounded-full filter blur-3xl translate-x-1/2 translate-y-1/2"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-16 animate-fade-in">
                    <h2 className="section-title">Informasi Acara</h2>
                    <p className="text-brown-700 text-xl font-medium mt-4">
                        Detail waktu dan tempat pelaksanaan pernikahan kami
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    {/* Akad Nikah Card */}
                    <div className="wedding-card p-10 text-center animate-slide-up hover:scale-105 transition-all duration-500 group relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-forest-400/0 to-forest-600/0 group-hover:from-forest-400/10 group-hover:to-forest-600/10 rounded-3xl transition-all duration-500"></div>

                        <div className="relative z-10">
                            <div className="w-24 h-24 bg-gradient-to-br from-forest-600 to-forest-700 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl group-hover:shadow-forest-500/50 transition-shadow duration-500">
                                <Calendar className="text-white" size={40} />
                            </div>

                            <h3 className="font-serif text-4xl font-bold text-forest-900 mb-8 group-hover:text-forest-700 transition-colors">
                                Akad Nikah
                            </h3>

                            <div className="space-y-4 text-brown-700">
                                <div className="flex items-center justify-center gap-3 text-lg">
                                    <Clock size={22} className="text-forest-600" />
                                    <span className="font-semibold">{weddingData.ceremonyTime}</span>
                                </div>
                                <div className="flex items-center justify-center gap-3">
                                    <Calendar size={22} className="text-forest-600" />
                                    <span className="text-base">
                                        {new Date(weddingData.weddingDate).toLocaleDateString('id-ID', {
                                            weekday: 'long',
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </span>
                                </div>
                                <div className="flex items-start justify-center gap-3 mt-6 pt-6 border-t border-brown-200">
                                    <MapPin size={22} className="mt-1 flex-shrink-0 text-forest-600" />
                                    <div className="text-center">
                                        <p className="font-bold text-forest-800 text-lg mb-1">{weddingData.venue}</p>
                                        <p className="text-brown-600">{weddingData.address}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="absolute top-3 left-3 w-10 h-10 border-t-2 border-l-2 border-forest-400/30 group-hover:border-forest-500 transition-colors"></div>
                        <div className="absolute bottom-3 right-3 w-10 h-10 border-b-2 border-r-2 border-forest-400/30 group-hover:border-forest-500 transition-colors"></div>
                    </div>

                    {/* Resepsi Card */}
                    <div className="wedding-card p-10 text-center animate-slide-up hover:scale-105 transition-all duration-500 group relative" style={{ animationDelay: '0.2s' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-gold-400/0 to-gold-600/0 group-hover:from-gold-400/10 group-hover:to-gold-600/10 rounded-3xl transition-all duration-500"></div>

                        <div className="relative z-10">
                            <div className="w-24 h-24 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl group-hover:shadow-gold-500/50 transition-shadow duration-500">
                                <Clock className="text-white" size={40} />
                            </div>

                            <h3 className="font-serif text-4xl font-bold text-forest-900 mb-8 group-hover:text-gold-700 transition-colors">
                                Resepsi
                            </h3>

                            <div className="space-y-4 text-brown-700">
                                <div className="flex items-center justify-center gap-3 text-lg">
                                    <Clock size={22} className="text-gold-600" />
                                    <span className="font-semibold">{weddingData.receptionTime}</span>
                                </div>
                                <div className="flex items-center justify-center gap-3">
                                    <Calendar size={22} className="text-gold-600" />
                                    <span className="text-base">
                                        {new Date(weddingData.weddingDate).toLocaleDateString('id-ID', {
                                            weekday: 'long',
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </span>
                                </div>
                                <div className="flex items-start justify-center gap-3 mt-6 pt-6 border-t border-brown-200">
                                    <MapPin size={22} className="mt-1 flex-shrink-0 text-gold-600" />
                                    <div className="text-center">
                                        <p className="font-bold text-forest-800 text-lg mb-1">{weddingData.venue}</p>
                                        <p className="text-brown-600">{weddingData.address}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="absolute top-3 left-3 w-10 h-10 border-t-2 border-l-2 border-gold-400/30 group-hover:border-gold-500 transition-colors"></div>
                        <div className="absolute bottom-3 right-3 w-10 h-10 border-b-2 border-r-2 border-gold-400/30 group-hover:border-gold-500 transition-colors"></div>
                    </div>
                </div>

                <div className="text-center mb-16 animate-fade-in">
                    <button
                        onClick={handleOpenMaps}
                        className="btn-primary inline-flex items-center gap-3 text-lg group relative overflow-hidden"
                    >
                        <Navigation size={24} className="group-hover:rotate-45 transition-transform duration-500" />
                        <span>Buka Google Maps</span>
                    </button>
                </div>

                <div className="glass-card p-4 sm:p-6 md:p-8 lg:p-12 text-center max-w-3xl mx-auto animate-scale-in relative">
                    <div className="absolute inset-0 opacity-5">
                        <div className="absolute inset-0 bg-wood-texture"></div>
                    </div>

                    <div className="relative z-10">
                        <h4 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900 mb-6 sm:mb-8">
                            Dress Code
                        </h4>

                        <div className="grid grid-cols-2 sm:flex sm:justify-center gap-4 sm:gap-6 md:gap-12 mb-8">
                            <div className="group cursor-pointer text-center">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br from-forest-500 to-forest-700 rounded-full mx-auto mb-2 sm:mb-3 shadow-xl group-hover:scale-110 group-hover:shadow-2xl transition-all duration-300 border-4 border-white"></div>
                                <p className="text-xs sm:text-sm md:text-base text-brown-700 font-semibold">Forest Green</p>
                            </div>

                            <div className="group cursor-pointer text-center">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full mx-auto mb-2 sm:mb-3 shadow-xl group-hover:scale-110 group-hover:shadow-2xl transition-all duration-300 border-4 border-white"></div>
                                <p className="text-xs sm:text-sm md:text-base text-brown-700 font-semibold">Gold</p>
                            </div>

                            <div className="group cursor-pointer text-center">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br from-brown-400 to-brown-600 rounded-full mx-auto mb-2 sm:mb-3 shadow-xl group-hover:scale-110 group-hover:shadow-2xl transition-all duration-300 border-4 border-white"></div>
                                <p className="text-xs sm:text-sm md:text-base text-brown-700 font-semibold">Brown</p>
                            </div>

                            <div className="group cursor-pointer text-center">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br from-sage-400 to-sage-600 rounded-full mx-auto mb-2 sm:mb-3 shadow-xl group-hover:scale-110 group-hover:shadow-2xl transition-all duration-300 border-4 border-white"></div>
                                <p className="text-xs sm:text-sm md:text-base text-brown-700 font-semibold">Sage</p>
                            </div>
                        </div>

                        <div className="bg-tan-100/50 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-brown-200/50">
                            <p className="text-brown-700 text-xs sm:text-sm md:text-base leading-relaxed">
                                🙏 Mohon menghindari penggunaan warna <span className="font-bold">putih</span> dan <span className="font-bold">hitam</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WeddingInfo;