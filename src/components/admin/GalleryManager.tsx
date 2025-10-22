import React, { useState } from 'react';
import { Image } from 'lucide-react';
import { useWedding } from '../../context/WeddingContext';

interface GalleryManagerProps {
    onSuccess: (message: string) => void;
    onError: (message: string) => void;
}

const GalleryManager: React.FC<GalleryManagerProps> = ({ onSuccess, onError }) => {
    const { galleryPhotos, updateGalleryPhotos } = useWedding();


    const [photoForm, setPhotoForm] = useState({
        imageUrl: '',
        caption: ''
    });
    const [addingPhoto, setAddingPhoto] = useState(false);

    const handleAddPhotoByUrl = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!photoForm.imageUrl.trim() || !photoForm.caption.trim()) {
            onError('❌ URL foto dan caption harus diisi!');
            return;
        }


        if (galleryPhotos.length >= 6) {
            onError('❌ Maksimal 6 foto!');
            return;
        }

        try {
            setAddingPhoto(true);

            const newPhoto = {
                id: Date.now().toString(),
                imageUrl: photoForm.imageUrl.trim(),
                caption: photoForm.caption.trim(),
                order: galleryPhotos.length + 1
            };

            const updatedPhotos = [...galleryPhotos, newPhoto];
            await updateGalleryPhotos(updatedPhotos);
            setPhotoForm({ imageUrl: '', caption: '' });
            onSuccess('✅ Foto berhasil ditambahkan!');
        } catch (err) {
            onError('❌ Gagal menambahkan foto');
            console.error(err);
        } finally {
            setAddingPhoto(false);
        }
    };

    const handleDeletePhoto = async (photoId: string) => {
        try {
            const newPhotos = galleryPhotos.filter(p => p.id !== photoId);
            await updateGalleryPhotos(newPhotos);
            onSuccess('✅ Foto berhasil dihapus!');
        } catch (err) {
            onError('❌ Gagal hapus foto');
        }
    };

    return (
        <div className="wedding-card p-8 mb-8">
            <h2 className="font-serif text-2xl font-bold text-forest-900 mb-6 flex items-center gap-2">
                <Image size={24} />
                Galeri Foto ({galleryPhotos.length}/6)
            </h2>

            {galleryPhotos.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    {galleryPhotos.map(photo => (
                        <div key={photo.id} className="relative group">
                            <img
                                src={photo.imageUrl}
                                alt={photo.caption}
                                className="w-full h-48 object-cover rounded-xl"
                            />
                            <button
                                onClick={() => handleDeletePhoto(photo.id)}
                                className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                ✕
                            </button>
                            <p className="mt-2 text-sm text-brown-700 text-center truncate">
                                {photo.caption}
                            </p>
                        </div>
                    ))}
                </div>
            )}
            {galleryPhotos.length < 6 && (
                <form onSubmit={handleAddPhotoByUrl} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-forest-800 mb-2">
                                URL Foto
                            </label>
                            <input
                                type="url"
                                placeholder="https://example.com/foto.jpg"
                                value={photoForm.imageUrl}
                                onChange={(e) => setPhotoForm({ ...photoForm, imageUrl: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-brown-300 rounded-xl focus:border-gold-500 focus:outline-none transition-colors"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-forest-800 mb-2">
                                Caption/Judul Foto
                            </label>
                            <input
                                type="text"
                                placeholder="Misal: Foto Prewedding"
                                value={photoForm.caption}
                                onChange={(e) => setPhotoForm({ ...photoForm, caption: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-brown-300 rounded-xl focus:border-gold-500 focus:outline-none transition-colors"
                                required
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={addingPhoto}
                        className="w-full md:w-auto px-6 py-3 bg-gold-600 hover:bg-gold-700 text-white font-semibold rounded-xl transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Image size={20} />
                        {addingPhoto ? 'Menambahkan...' : 'Tambah Foto'}
                    </button>
                    <p className="text-brown-600 text-sm">
                        Sisa slot foto: {6 - galleryPhotos.length} | Gunakan URL gambar yang valid (jpg, png, webp)
                    </p>
                </form>
            )}
        </div>
    );
};

export default GalleryManager;