export interface RSVPData {
    id?: string;
    name: string;
    email: string;
    attendance: 'hadir' | 'tidak_hadir' | 'ragu';
    guestsCount: number;
    message: string;
    phoneNumber: string;
    timestamp: number;
}

export interface WedingInfo {
    brideName: string;
    groomName: string;
    weddingDate: string;
    venue: string;
    address: string;
    mapLink: string;
    ceremonyTime: string;
    receptionTime: string;
}

export interface GalleryPhoto {
    id: string;
    imageUrl: string;
    caption: string;
    order: number;
}