import React, { useState, useEffect } from 'react';
import { Save, Music, Loader } from 'lucide-react';
import { useWedding } from '../../context/WeddingContext';

interface MusicUploaderProps {
    onSuccess: (message: string) => void;
    onError: (message: string) => void;
}

const MusicUploader: React.FC<MusicUploaderProps> = ({ onSuccess, onError }) => {
    const { weddingData, updateWeddingData } = useWedding();
    const [formData, setFormData] = useState(weddingData);
    const [uploadingMusic, setUploadingMusic] = useState(false);

    useEffect(() => {
        setFormData(weddingData);
    }, [weddingData]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleMusicUrlSave = async () => {
        if (!formData.musicUrl.trim()) {
            onError('❌ Masukkan URL musik dulu');
            return;
        }

        try {
            setUploadingMusic(true);

            const audio = new Audio();
            audio.src = formData.musicUrl;

            await new Promise((resolve, reject) => {
                audio.oncanplaythrough = () => resolve(true);
                audio.onerror = () => reject(new Error('URL tidak valid atau tidak bisa diputar'));
                audio.load();

                setTimeout(() => reject(new Error('Timeout loading audio')), 10000);
            });


            await updateWeddingData({ musicUrl: formData.musicUrl });

            onSuccess('✅ Music URL berhasil disimpan!');
        } catch (err: any) {
            onError(`❌ ${err.message || 'URL musik tidak valid'}`);
        } finally {
            setUploadingMusic(false);
        }
    };

    const testMusicUrl = () => {
        if (!formData.musicUrl.trim()) {
            onError('❌ Masukkan URL musik dulu');
            return;
        }

        const audio = new Audio(formData.musicUrl);
        audio.volume = 0.3;

        audio.play().then(() => {
            onSuccess('✅ URL musik valid! Bisa diputar.');
        }).catch(() => {
            onError('❌ URL tidak bisa diputar. Cek URL-nya.');
        });
    };

    const handleDeleteMusic = async () => {
        try {
            setUploadingMusic(true);

            await updateWeddingData({ musicUrl: '' });

            onSuccess('✅ Musik berhasil dihapus!');
        } catch (err) {
            onError('❌ Gagal hapus musik');
            console.error(err);
        } finally {
            setUploadingMusic(false);
        }
    };

    return (
        <div className="wedding-card p-8 mb-8">
            <h2 className="font-serif text-2xl font-bold text-forest-900 mb-6 flex items-center gap-2">
                <Music size={24} />
                Upload Musik Background
            </h2>

            <div className="space-y-4">

                {weddingData.musicUrl && (
                    <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-green-800 font-semibold">
                                ✅ Musik Background Aktif
                            </p>
                            <button
                                onClick={handleDeleteMusic}
                                disabled={uploadingMusic}
                                className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 disabled:bg-gray-300 transition-colors text-sm"
                            >
                                🗑️ Hapus
                            </button>
                        </div>
                        <audio controls className="w-full">
                            <source src={weddingData.musicUrl} />
                        </audio>
                        <p className="text-green-700 text-xs mt-2 break-all">
                            {weddingData.musicUrl}
                        </p>
                    </div>
                )}

                <div>
                    <label className="block text-forest-800 font-semibold mb-2">
                        Music URL {!weddingData.musicUrl ? '*' : '(Ganti musik)'}
                    </label>
                    <input
                        type="url"
                        name="musicUrl"
                        value={formData.musicUrl}
                        onChange={handleInputChange}
                        placeholder="https://example.com/music.mp3"
                        className="w-full px-4 py-3 border-2 border-brown-300 rounded-xl focus:ring-4 focus:ring-gold-200 focus:border-gold-500 transition-all"
                    />
                    <p className="text-brown-600 text-sm mt-2">
                        Paste direct link ke file musik (MP3, WAV, OGG)
                    </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                    <h4 className="font-medium text-gray-800 mb-2">📝 Contoh URL yang bisa dipakai:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Direct link: https://example.com/song.mp3</li>
                        <li>• Google Drive: https://drive.google.com/uc?id=FILE_ID</li>
                        <li>• Dropbox: https://dl.dropboxusercontent.com/s/xxx/song.mp3</li>
                        <li>• Free music: https://www.soundjay.com/misc/sounds/magic-chime-02.mp3</li>
                    </ul>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={testMusicUrl}
                        disabled={!formData.musicUrl || uploadingMusic}
                        className="flex-1 bg-gray-600 text-white px-4 py-3 rounded-xl hover:bg-gray-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                    >
                        <Music size={20} />
                        Test Play
                    </button>

                    <button
                        onClick={handleMusicUrlSave}
                        disabled={!formData.musicUrl || uploadingMusic}
                        className="flex-1 btn-primary flex items-center justify-center gap-2"
                    >
                        {uploadingMusic ? (
                            <Loader className="animate-spin" size={20} />
                        ) : (
                            <Save size={20} />
                        )}
                        {uploadingMusic ? 'Saving...' : 'Save Music URL'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MusicUploader;