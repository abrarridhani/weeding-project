import React, { useState, useEffect } from 'react';
import { Send, Users, CheckCircle, XCircle, Clock, MessageCircle, Heart } from 'lucide-react';
import { collection, addDoc, getDocs, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

interface RSVPFormData {
    name: string;
    attendance: '' | 'hadir' | 'tidak_hadir' | 'ragu';
    guestCount: number;
    message: string;
    phoneNumber: string;
}

interface RSVPData extends RSVPFormData {
    id: string;
    timestamp: any;
}

const RSVP: React.FC = () => {
    const [formData, setFormData] = useState<RSVPFormData>({
        name: '',
        attendance: '',
        guestCount: 1,
        message: '',
        phoneNumber: ''
    });

    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);
    const [messages, setMessages] = useState<RSVPData[]>([]);
    const [loadingMessages, setLoadingMessages] = useState<boolean>(true);

    // Load messages dari Firebase
    useEffect(() => {
        loadMessages();
    }, []);

    const loadMessages = async () => {
        try {
            const q = query(
                collection(db, 'rsvp'),
                orderBy('timestamp', 'desc')
            );
            const querySnapshot = await getDocs(q);

            const messageList: RSVPData[] = [];
            querySnapshot.forEach((doc) => {
                const data = doc.data();
                if (data.message && data.message.trim()) {
                    // Only include RSVP with messages
                    messageList.push({
                        id: doc.id,
                        ...data
                    } as RSVPData);
                }
            });

            setMessages(messageList);
        } catch (error) {
            console.error('Error loading messages:', error);
        } finally {
            setLoadingMessages(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>): void => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'guestCount' ? parseInt(value) : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();

        if (!formData.name || !formData.attendance) {
            alert('Mohon isi nama dan pilihan kehadiran');
            return;
        }

        setIsSubmitting(true);

        try {
            // Save ke Firebase
            await addDoc(collection(db, 'rsvp'), {
                ...formData,
                timestamp: serverTimestamp()
            });

            // Refresh messages if ada ucapan baru
            if (formData.message.trim()) {
                await loadMessages();
            }
            // await addDoc(collection(db, 'rsvp'), {...formData, timestamp: Timestamp.now()});

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            setSubmitSuccess(true);
            setFormData({
                name: '',
                attendance: '',
                guestCount: 1,
                message: '',
                phoneNumber: ''
            });

            setTimeout(() => setSubmitSuccess(false), 5000);

        } catch (error) {
            console.error('Error submitting RSVP:', error);
            alert('Terjadi kesalahan. Silakan coba lagi.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="py-20 px-4 bg-gradient-to-br from-tan-50 via-white to-sage-50/30 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-10 left-10 w-80 h-80 bg-forest-200/20 rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-80 h-80 bg-gold-200/20 rounded-full filter blur-3xl"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16 animate-fade-in">
                    <div className="flex items-center justify-center mb-6">
                        <Users className="text-gold-600" size={40} />
                    </div>
                    <h2 className="section-title">Konfirmasi Kehadiran</h2>
                    <p className="text-brown-700 text-xl font-medium mt-4">
                        Mohon konfirmasi kehadiran Anda untuk membantu persiapan acara kami
                    </p>

                    {/* Decorative Line */}
                    <div className="flex items-center justify-center mt-6">
                        <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold-400"></div>
                        <Heart className="mx-4 text-gold-500 fill-gold-500" size={20} />
                        <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold-400"></div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-5 gap-8">
                    {/* RSVP Form */}
                    <div className="lg:col-span-3">
                        <div className="wedding-card p-8 md:p-10 animate-slide-up relative">
                            <h3 className="font-serif text-3xl font-bold text-forest-900 mb-8 text-center">
                                Form Konfirmasi
                            </h3>

                            {submitSuccess && (
                                <div className="bg-green-50 border-2 border-green-300 rounded-2xl p-6 mb-8 text-center animate-scale-in">
                                    <CheckCircle className="text-green-600 mx-auto mb-3" size={48} />
                                    <p className="text-green-800 font-semibold text-lg">
                                        Terima kasih! ✨
                                    </p>
                                    <p className="text-green-700 mt-2">
                                        Konfirmasi kehadiran Anda telah diterima
                                    </p>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                {/* Name */}
                                <div>
                                    <label className="block text-forest-800 font-semibold mb-3 text-lg">
                                        Nama Lengkap <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="w-full px-5 py-4 border-2 border-brown-300 rounded-xl focus:ring-4 focus:ring-gold-200 focus:border-gold-500 transition-all text-lg bg-white/80"
                                        placeholder="Masukkan nama lengkap"
                                        required
                                    />
                                </div>

                                {/* Phone Number */}
                                <div>
                                    <label className="block text-forest-800 font-semibold mb-3 text-lg">
                                        Nomor WhatsApp
                                    </label>
                                    <input
                                        type="tel"
                                        name="phoneNumber"
                                        value={formData.phoneNumber}
                                        onChange={handleInputChange}
                                        className="w-full px-5 py-4 border-2 border-brown-300 rounded-xl focus:ring-4 focus:ring-gold-200 focus:border-gold-500 transition-all text-lg bg-white/80"
                                        placeholder="08xx xxxx xxxx"
                                    />
                                </div>

                                {/* Attendance */}
                                <div>
                                    <label className="block text-forest-800 font-semibold mb-4 text-lg">
                                        Kehadiran <span className="text-red-500">*</span>
                                    </label>
                                    <div className="space-y-3">
                                        {[
                                            { value: 'hadir' as const, label: '✅ Hadir', color: 'green', icon: CheckCircle },
                                            { value: 'tidak_hadir' as const, label: '❌ Tidak Hadir', color: 'red', icon: XCircle },
                                            { value: 'ragu' as const, label: '⏳ Masih Ragu', color: 'yellow', icon: Clock }
                                        ].map(option => (
                                            <label key={option.value} className="flex items-center cursor-pointer group">
                                                <input
                                                    type="radio"
                                                    name="attendance"
                                                    value={option.value}
                                                    checked={formData.attendance === option.value}
                                                    onChange={handleInputChange}
                                                    className="mr-4 w-5 h-5 text-gold-600 focus:ring-gold-500 cursor-pointer"
                                                    required
                                                />
                                                <div className={`flex items-center gap-3 px-5 py-3 rounded-xl border-2 flex-1 transition-all ${formData.attendance === option.value
                                                    ? 'border-gold-500 bg-gold-50'
                                                    : 'border-brown-200 bg-white/50 group-hover:border-gold-300 group-hover:bg-gold-50/50'
                                                    }`}>
                                                    <option.icon size={20} className={`text-${option.color}-500`} />
                                                    <span className="text-forest-800 font-medium text-lg">{option.label}</span>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Guest Count */}
                                {formData.attendance === 'hadir' && (
                                    <div className="animate-slide-down">
                                        <label className="block text-forest-800 font-semibold mb-3 text-lg">
                                            Jumlah Tamu
                                        </label>
                                        <select
                                            name="guestCount"
                                            value={formData.guestCount}
                                            onChange={handleInputChange}
                                            className="w-full px-5 py-4 border-2 border-brown-300 rounded-xl focus:ring-4 focus:ring-gold-200 focus:border-gold-500 transition-all text-lg bg-white/80 cursor-pointer"
                                        >
                                            {[1, 2, 3, 4, 5].map(num => (
                                                <option key={num} value={num}>
                                                    {num} Orang {num === 1 ? '(Saya Sendiri)' : ''}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                )}

                                {/* Message */}
                                <div>
                                    <label className="block text-forest-800 font-semibold mb-3 text-lg">
                                        💌 Ucapan & Doa
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        rows={5}
                                        className="w-full px-5 py-4 border-2 border-brown-300 rounded-xl focus:ring-4 focus:ring-gold-200 focus:border-gold-500 transition-all resize-none text-lg bg-white/80"
                                        placeholder="Berikan ucapan dan doa terbaik untuk kami..."
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full btn-primary flex items-center justify-center gap-3 text-xl disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                                            Mengirim...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={24} />
                                            Kirim Konfirmasi
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Wishes & Messages */}
                    <div className="lg:col-span-2">
                        {/* Wishes & Messages */}
                        <div className="glass-card p-6">
                            <h4 className="font-serif text-xl font-bold text-forest-900 mb-6 text-center flex items-center justify-center gap-2">
                                <MessageCircle className="text-gold-600" size={24} />
                                Ucapan & Doa
                            </h4>

                            {loadingMessages ? (
                                <div className="text-center py-8">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-forest-700 mx-auto mb-2"></div>
                                    <p className="text-brown-600">Memuat ucapan...</p>
                                </div>
                            ) : (
                                <div className="max-h-96 overflow-y-auto space-y-4 custom-scrollbar">
                                    {messages.map((message) => (
                                        <div key={message.id} className="border-2 border-brown-200 rounded-xl p-4 bg-gradient-to-br from-white to-tan-50 hover:shadow-lg transition-all">
                                            <div className="flex items-center gap-2 mb-2">
                                                <div className="w-8 h-8 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center">
                                                    <span className="text-white text-sm font-bold">
                                                        {message.name.charAt(0).toUpperCase()}
                                                    </span>
                                                </div>
                                                <div>
                                                    <h5 className="font-semibold text-forest-900">{message.name}</h5>
                                                    <p className="text-xs text-brown-600">
                                                        {message.timestamp?.toDate ?
                                                            message.timestamp.toDate().toLocaleDateString('id-ID') :
                                                            new Date(message.timestamp).toLocaleDateString('id-ID')
                                                        }
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="bg-white/80 rounded-lg p-3 border border-brown-200">
                                                <p className="text-brown-800 italic leading-relaxed">
                                                    "{message.message}"
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                    {messages.length === 0 && (
                                        <div className="text-center py-12">
                                            <MessageCircle className="text-brown-300 mx-auto mb-3" size={48} />
                                            <p className="text-brown-500">Belum ada ucapan yang dibagikan</p>
                                            <p className="text-brown-400 text-sm mt-1">
                                                Jadilah yang pertama memberikan ucapan!
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RSVP;