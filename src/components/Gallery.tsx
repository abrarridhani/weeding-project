import React, { useState } from 'react';
import { Camera, X, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';
import type { GalleryPhoto } from '../types';

const Gallery: React.FC = () => {
    const { galleryPhotos, loading } = useWedding();
    const [selectedImage, setSelectedImage] = useState<GalleryPhoto | null>(null);
    const [currentIndex, setCurrentIndex] = useState<number>(0);

    // Debug: Log gallery data
    React.useEffect(() => {
        console.log('Gallery Debug:', {
            loading,
            galleryPhotosCount: galleryPhotos?.length || 0,
            galleryPhotos: galleryPhotos
        });
    }, [galleryPhotos, loading]);

    const openModal = (photo: GalleryPhoto, index: number): void => {
        setSelectedImage(photo);
        setCurrentIndex(index);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = (): void => {
        setSelectedImage(null);
        document.body.style.overflow = 'unset';
    };

    const nextImage = (): void => {
        if (galleryPhotos.length === 0) return;
        const nextIndex = (currentIndex + 1) % galleryPhotos.length;
        setCurrentIndex(nextIndex);
        setSelectedImage(galleryPhotos[nextIndex]);
    };

    const prevImage = (): void => {
        if (galleryPhotos.length === 0) return;
        const prevIndex = currentIndex === 0 ? galleryPhotos.length - 1 : currentIndex - 1;
        setCurrentIndex(prevIndex);
        setSelectedImage(galleryPhotos[prevIndex]);
    };

    // Handle keyboard navigation
    React.useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            if (!selectedImage) return;
            if (e.key === 'Escape') closeModal();
            if (e.key === 'ArrowLeft') prevImage();
            if (e.key === 'ArrowRight') nextImage();
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [selectedImage, currentIndex]);

    return (
        <section className="py-20 px-4 bg-gradient-to-br from-sage-50/50 via-white to-tan-50/50 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-20 right-10 w-72 h-72 bg-forest-200/20 rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-20 left-10 w-72 h-72 bg-gold-200/20 rounded-full filter blur-3xl"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16 animate-fade-in">
                    <div className="flex items-center justify-center mb-6">
                        <Camera className="text-gold-600" size={40} />
                    </div>
                    <h2 className="section-title">Galeri Foto</h2>
                    <p className="text-brown-700 text-xl font-medium mt-4">
                        Momen-momen indah dalam perjalanan cinta kami
                    </p>

                    {/* Decorative Line */}
                    <div className="flex items-center justify-center mt-6">
                        <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold-400"></div>
                        <Heart className="mx-4 text-gold-500 fill-gold-500" size={20} />
                        <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold-400"></div>
                    </div>
                </div>

                {/* Photo Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {loading ? (
                        // Loading State
                        <div className="col-span-full text-center py-12">
                            <div className="animate-spin mx-auto w-12 h-12 border-4 border-gold-300 border-t-gold-600 rounded-full mb-4"></div>
                            <p className="text-brown-600 text-lg">Memuat galeri foto...</p>
                        </div>
                    ) : galleryPhotos.length > 0 ? (
                        galleryPhotos.map((photo: GalleryPhoto, index: number) => {
                            console.log('Rendering photo:', photo.id, photo.imageUrl);
                            return (
                                <div
                                    key={photo.id}
                                    className="group relative overflow-hidden rounded-2xl cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-slide-up min-h-[200px] md:min-h-[250px]"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                    onClick={() => openModal(photo, index)}
                                >
                                    {/* Image Container */}
                                    <div className="w-full h-[200px] md:h-[250px] lg:h-[300px] overflow-hidden bg-gradient-to-br from-brown-200 to-sage-200 relative border-2 border-gold-200/50">
                                        <img
                                            src={photo.imageUrl}
                                            alt={photo.caption}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 shadow-lg"
                                            loading="eager"
                                            onLoad={() => console.log('Image loaded:', photo.imageUrl)}
                                            onError={(e) => {
                                                console.log('Image failed to load:', photo.imageUrl);
                                                const target = e.target as HTMLImageElement;
                                                target.src = "https://via.placeholder.com/400x400/d4af7a/ffffff?text=Foto+Tidak+Ditemukan";
                                            }}
                                        />

                                        {/* Always visible caption overlay */}
                                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                                            <p className="text-white text-sm font-medium truncate">
                                                {photo.caption}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        <div className="absolute bottom-0 left-0 right-0 p-6">
                                            <p className="text-white font-semibold text-lg mb-2">
                                                {photo.caption}
                                            </p>
                                            <div className="flex items-center gap-2 text-tan-200 text-sm">
                                                <Camera size={16} />
                                                <span>Klik untuk memperbesar</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Border Glow Effect */}
                                    <div className="absolute inset-0 border-4 border-gold-400/0 group-hover:border-gold-400/50 rounded-2xl transition-all duration-500"></div>

                                    {/* Corner Decorations */}
                                    <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-white/0 group-hover:border-white/70 transition-all duration-500"></div>
                                    <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-white/0 group-hover:border-white/70 transition-all duration-500"></div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="col-span-full text-center py-12">
                            <Camera className="mx-auto text-brown-400 mb-4" size={48} />
                            <p className="text-brown-600 text-lg">Belum ada foto di galeri</p>
                            <p className="text-brown-500 text-sm mt-2">Admin dapat menambahkan foto melalui panel admin</p>
                        </div>
                    )}
                </div>

                {/* Modal Lightbox */}
                {selectedImage && (
                    <div
                        className="fixed inset-0 bg-forest-950/95 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
                        onClick={closeModal}
                    >
                        <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
                            {/* Close Button */}
                            <button
                                onClick={closeModal}
                                className="absolute -top-14 right-0 z-10 bg-white/10 backdrop-blur-md rounded-full p-3 text-white hover:bg-white/20 transition-all duration-300 group"
                                aria-label="Close"
                            >
                                <X size={28} className="group-hover:rotate-90 transition-transform duration-300" />
                            </button>

                            {/* Navigation Buttons */}
                            <button
                                onClick={prevImage}
                                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/10 backdrop-blur-md rounded-full p-4 text-white hover:bg-white/20 transition-all duration-300 group"
                                aria-label="Previous"
                            >
                                <ChevronLeft size={32} className="group-hover:-translate-x-1 transition-transform duration-300" />
                            </button>

                            <button
                                onClick={nextImage}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/10 backdrop-blur-md rounded-full p-4 text-white hover:bg-white/20 transition-all duration-300 group"
                                aria-label="Next"
                            >
                                <ChevronRight size={32} className="group-hover:translate-x-1 transition-transform duration-300" />
                            </button>

                            {/* Image Container */}
                            <div className="relative bg-gradient-to-br from-brown-900 to-forest-900 rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src={selectedImage.imageUrl}
                                    alt={selectedImage.caption}
                                    className="w-full max-h-[80vh] object-contain animate-scale-in"
                                />

                                {/* Caption Overlay */}
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-forest-900 via-forest-900/70 to-transparent p-8">
                                    <p className="text-white text-2xl font-semibold text-center mb-2">
                                        {selectedImage.caption}
                                    </p>
                                    <p className="text-tan-200 text-center">
                                        {currentIndex + 1} dari {galleryPhotos.length}
                                    </p>
                                </div>
                            </div>

                            {/* Keyboard Hint */}
                            <div className="text-center mt-6">
                                <p className="text-tan-300 text-sm">
                                    Gunakan tombol ← → atau klik panah untuk navigasi | ESC untuk menutup
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Gallery;