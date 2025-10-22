import React, { useState, useEffect } from 'react';
import { Clock, Heart } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

interface TimeUnitProps {
    value: number;
    label: string;
    delay: string;
}

const CountdownTimer: React.FC = () => {
    const { weddingData } = useWedding(); // ← Baca dari Context!

    const [timeLeft, setTimeLeft] = useState<TimeLeft>({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const targetDate = new Date(weddingData.weddingDate).getTime();

        const timer = setInterval(() => {
            const now = new Date().getTime();
            const difference = targetDate - now;

            if (difference > 0) {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((difference % (1000 * 60)) / 1000);

                setTimeLeft({ days, hours, minutes, seconds });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [weddingData.weddingDate]);

    const TimeUnit: React.FC<TimeUnitProps> = ({ value, label, delay }) => (
        <div
            className="accent-card p-6 md:p-8 text-center min-w-[90px] md:min-w-[120px] group hover:scale-110 transition-all duration-500 animate-slide-up relative overflow-hidden"
            style={{ animationDelay: delay }}
        >
            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div className="relative z-10">
                <div className="text-4xl md:text-5xl font-bold text-forest-800 font-serif mb-3">
                    {value.toString().padStart(2, '0')}
                </div>
                <div className="text-sm md:text-base text-brown-600 uppercase tracking-wide font-semibold">
                    {label}
                </div>
            </div>

            <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-gold-400/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-gold-400/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
    );

    return (
        <section className="py-20 px-4 bg-gradient-to-br from-tan-50 via-white to-sage-50/30 relative overflow-hidden">
            <div className="absolute top-10 left-10 w-64 h-64 bg-forest-200/20 rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-64 h-64 bg-gold-200/20 rounded-full filter blur-3xl"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-16 animate-fade-in">
                    <div className="flex items-center justify-center mb-6">
                        <div className="p-4 bg-gradient-to-br from-forest-100 to-sage-100 rounded-full shadow-lg">
                            <Clock className="text-forest-700" size={40} />
                        </div>
                    </div>

                    <h2 className="section-title">Menghitung Hari</h2>
                    <p className="text-brown-700 text-xl md:text-2xl font-medium mt-4 font-serif">
                        Waktu yang tersisa hingga hari bahagia kami
                    </p>

                    <div className="flex items-center justify-center mt-8">
                        <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold-400"></div>
                        <Heart className="mx-4 text-gold-500 fill-gold-500" size={20} />
                        <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold-400"></div>
                    </div>
                </div>

                <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-16">
                    <TimeUnit value={timeLeft.days} label="Hari" delay="0s" />
                    <TimeUnit value={timeLeft.hours} label="Jam" delay="0.1s" />
                    <TimeUnit value={timeLeft.minutes} label="Menit" delay="0.2s" />
                    <TimeUnit value={timeLeft.seconds} label="Detik" delay="0.3s" />
                </div>

                <div className="wedding-card p-8 md:p-12 max-w-4xl mx-auto animate-scale-in relative">
                    <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-gold-500/40"></div>
                    <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-gold-500/40"></div>
                    <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-gold-500/40"></div>
                    <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-gold-500/40"></div>

                    <div className="relative z-10">
                        <p className="text-brown-800 text-lg md:text-xl italic font-serif leading-relaxed text-center">
                            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu
                            isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa
                            tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang.
                            Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda
                            bagi kaum yang berfikir."
                        </p>
                        <div className="flex items-center justify-center mt-6">
                            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500"></div>
                            <p className="text-gold-700 font-bold mx-4 text-lg">
                                QS. Ar-Rum: 21
                            </p>
                            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CountdownTimer;