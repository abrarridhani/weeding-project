import React, { useState, useEffect } from 'react';
import { Save, Home, Loader } from 'lucide-react';
import { useWedding } from '../../context/WeddingContext';

interface WeddingInfoFormProps {
    onSuccess: (message: string) => void;
    onError: (message: string) => void;
}

const WeddingInfoForm: React.FC<WeddingInfoFormProps> = ({ onSuccess, onError }) => {
    const { weddingData, updateWeddingData } = useWedding();
    const [formData, setFormData] = useState(weddingData);
    const [uploading, setUploading] = useState(false);


    useEffect(() => {
        setFormData(weddingData);
    }, [weddingData]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSaveWeddingInfo = async () => {
        try {
            setUploading(true);
            await updateWeddingData(formData);
            onSuccess('✅ Data berhasil disimpan!');
        } catch (err) {
            onError('❌ Gagal menyimpan data');
            console.error(err);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="wedding-card p-8 mb-8">
            <h2 className="font-serif text-2xl font-bold text-forest-900 mb-6 flex items-center gap-2">
                <Home size={24} />
                Informasi Pernikahan
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

                <div>
                    <label className="block text-forest-800 font-semibold mb-2">
                        Nama Mempelai Wanita
                    </label>
                    <input
                        type="text"
                        name="brideName"
                        value={formData.brideName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-brown-300 rounded-xl focus:ring-4 focus:ring-gold-200 focus:border-gold-500 transition-all"
                    />
                </div>


                <div>
                    <label className="block text-forest-800 font-semibold mb-2">
                        Nama Mempelai Pria
                    </label>
                    <input
                        type="text"
                        name="groomName"
                        value={formData.groomName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-brown-300 rounded-xl focus:ring-4 focus:ring-gold-200 focus:border-gold-500 transition-all"
                    />
                </div>


                <div>
                    <label className="block text-forest-800 font-semibold mb-2">
                        Tanggal & Waktu Pernikahan
                    </label>
                    <input
                        type="datetime-local"
                        name="weddingDate"
                        value={formData.weddingDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-brown-300 rounded-xl focus:ring-4 focus:ring-gold-200 focus:border-gold-500 transition-all"
                    />
                </div>


                <div>
                    <label className="block text-forest-800 font-semibold mb-2">
                        Nama Gedung/Tempat
                    </label>
                    <input
                        type="text"
                        name="venue"
                        value={formData.venue}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-brown-300 rounded-xl focus:ring-4 focus:ring-gold-200 focus:border-gold-500 transition-all"
                    />
                </div>


                <div className="md:col-span-2">
                    <label className="block text-forest-800 font-semibold mb-2">
                        Alamat Lengkap
                    </label>
                    <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-brown-300 rounded-xl focus:ring-4 focus:ring-gold-200 focus:border-gold-500 transition-all"
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block text-forest-800 font-semibold mb-2">
                        Link Google Maps
                    </label>
                    <input
                        type="url"
                        name="mapsLink"
                        value={formData.mapsLink}
                        onChange={handleInputChange}
                        placeholder="https://maps.google.com/?q=..."
                        className="w-full px-4 py-3 border-2 border-brown-300 rounded-xl focus:ring-4 focus:ring-gold-200 focus:border-gold-500 transition-all"
                    />
                </div>

                <div>
                    <label className="block text-forest-800 font-semibold mb-2">
                        Waktu Akad
                    </label>
                    <input
                        type="text"
                        name="ceremonyTime"
                        value={formData.ceremonyTime}
                        onChange={handleInputChange}
                        placeholder="10:00 WIB"
                        className="w-full px-4 py-3 border-2 border-brown-300 rounded-xl focus:ring-4 focus:ring-gold-200 focus:border-gold-500 transition-all"
                    />
                </div>

                <div>
                    <label className="block text-forest-800 font-semibold mb-2">
                        Waktu Resepsi
                    </label>
                    <input
                        type="text"
                        name="receptionTime"
                        value={formData.receptionTime}
                        onChange={handleInputChange}
                        placeholder="12:00 - 15:00 WIB"
                        className="w-full px-4 py-3 border-2 border-brown-300 rounded-xl focus:ring-4 focus:ring-gold-200 focus:border-gold-500 transition-all"
                    />
                </div>
            </div>


            <button
                onClick={handleSaveWeddingInfo}
                disabled={uploading}
                className="w-full btn-primary mt-6 flex items-center justify-center gap-2"
            >
                {uploading ? (
                    <>
                        <Loader className="animate-spin" size={20} />
                        Menyimpan...
                    </>
                ) : (
                    <>
                        <Save size={20} />
                        Simpan Informasi Pernikahan
                    </>
                )}
            </button>
        </div>
    );
};

export default WeddingInfoForm;