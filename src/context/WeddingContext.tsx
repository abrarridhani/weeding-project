import React, { createContext, useContext, useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

interface WeddingData {
    brideName: string;
    groomName: string;
    weddingDate: string;
    venue: string;
    address: string;
    mapsLink: string;
    ceremonyTime: string;
    receptionTime: string;
    musicUrl: string;
}

interface GalleryPhoto {
    id: string;
    imageUrl: string;
    caption: string;
    order: number;
}

interface WeddingContextType {
    weddingData: WeddingData;
    galleryPhotos: GalleryPhoto[];
    updateWeddingData: (data: Partial<WeddingData>) => Promise<void>;
    updateGalleryPhotos: (photos: GalleryPhoto[]) => Promise<void>;
    addGalleryPhoto: (photo: Omit<GalleryPhoto, 'id' | 'order'>) => Promise<void>;
    removeGalleryPhoto: (photoId: string) => Promise<void>;
    loading: boolean;
}

const WeddingContext = createContext<WeddingContextType | undefined>(undefined);

export const WeddingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [weddingData, setWeddingData] = useState<WeddingData>({
        brideName: "",
        groomName: "",
        weddingDate: "",
        venue: "",
        address: "",
        mapsLink: "",
        ceremonyTime: "",
        receptionTime: "",
        musicUrl: ""
    });
    const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadWeddingData();
        loadGalleryPhotos();
        initializeDummyPhotosIfEmpty();
    }, []);

    const initializeDummyPhotosIfEmpty = async () => {
        try {
            const docRef = doc(db, 'wedding', 'gallery');
            const docSnap = await getDoc(docRef);

            if (!docSnap.exists() || !docSnap.data()?.photos?.length) {
                console.log('No photos found, adding dummy photos for testing...');
                const dummyPhotos: GalleryPhoto[] = [
                    {
                        id: "dummy1",
                        imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=500&fit=crop",
                        caption: "Beautiful Wedding Moment",
                        order: 1
                    },
                    {
                        id: "dummy2",
                        imageUrl: "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=500&h=500&fit=crop",
                        caption: "Pre-wedding Session",
                        order: 2
                    },
                    {
                        id: "dummy3",
                        imageUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=500&h=500&fit=crop",
                        caption: "Sweet Couple",
                        order: 3
                    }
                ];

                await setDoc(docRef, { photos: dummyPhotos });
                setGalleryPhotos(dummyPhotos);
                console.log('Dummy photos added successfully');
            }
        } catch (error) {
            console.error('Error initializing dummy photos:', error);
        }
    };

    const loadWeddingData = async () => {
        try {
            const docRef = doc(db, 'wedding', 'info');
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                setWeddingData(docSnap.data() as WeddingData);
            }
        } catch (error) {
            console.error('Error loading wedding data:', error);
        } finally {
            setLoading(false);
        }
    };

    const loadGalleryPhotos = async () => {
        try {
            const docRef = doc(db, 'wedding', 'gallery');
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const photos = docSnap.data().photos || [];
                console.log('Loading gallery from Firebase:', photos);
                setGalleryPhotos(photos);
            } else {
                console.log('No gallery document found in Firebase');
                setGalleryPhotos([]);
            }
        } catch (error) {
            console.error('Error loading gallery:', error);
        }
    };

    const updateWeddingData = async (data: Partial<WeddingData>) => {
        try {
            const docRef = doc(db, 'wedding', 'info');
            const docSnap = await getDoc(docRef);

            let existingData = weddingData;
            if (docSnap.exists()) {
                existingData = docSnap.data() as WeddingData;
            }

            const newData = { ...existingData, ...data };

            await setDoc(docRef, newData);

            setWeddingData(newData);
        } catch (error) {
            console.error('Error updating wedding data:', error);
            throw error;
        }
    };

    const updateGalleryPhotos = async (photos: GalleryPhoto[]) => {
        try {
            const sortedPhotos = photos.sort((a, b) => a.order - b.order);

            const docRef = doc(db, 'wedding', 'gallery');
            await setDoc(docRef, { photos: sortedPhotos });

            setGalleryPhotos(sortedPhotos);
        } catch (error) {
            console.error('Error updating gallery:', error);
            throw error;
        }
    };

    const addGalleryPhoto = async (photo: Omit<GalleryPhoto, 'id' | 'order'>) => {
        try {
            const docRef = doc(db, 'wedding', 'gallery');
            const docSnap = await getDoc(docRef);

            let existingPhotos: GalleryPhoto[] = [];
            if (docSnap.exists()) {
                existingPhotos = docSnap.data().photos || [];
            }

            const newPhoto: GalleryPhoto = {
                ...photo,
                id: Date.now().toString(),
                order: existingPhotos.length + 1
            };

            const updatedPhotos = [...existingPhotos, newPhoto];

            await setDoc(docRef, { photos: updatedPhotos });

            setGalleryPhotos(updatedPhotos);
        } catch (error) {
            console.error('Error adding gallery photo:', error);
            throw error;
        }
    };

    const removeGalleryPhoto = async (photoId: string) => {
        try {
            // Get existing photos first
            const docRef = doc(db, 'wedding', 'gallery');
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const existingPhotos: GalleryPhoto[] = docSnap.data().photos || [];
                const updatedPhotos = existingPhotos.filter(photo => photo.id !== photoId);

                // Reorder photos
                const reorderedPhotos = updatedPhotos.map((photo, index) => ({
                    ...photo,
                    order: index + 1
                }));

                // Update ke Firebase
                await setDoc(docRef, { photos: reorderedPhotos });

                // Update local state
                setGalleryPhotos(reorderedPhotos);
            }
        } catch (error) {
            console.error('Error removing gallery photo:', error);
            throw error;
        }
    };

    return (
        <WeddingContext.Provider
            value={{
                weddingData,
                galleryPhotos,
                updateWeddingData,
                updateGalleryPhotos,
                addGalleryPhoto,
                removeGalleryPhoto,
                loading
            }}
        >
            {children}
        </WeddingContext.Provider>
    );
};

export const useWedding = () => {
    const context = useContext(WeddingContext);
    if (!context) {
        throw new Error('useWedding must be used within WeddingProvider');
    }
    return context;
};