import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import {
    AdminHeader,
    MessageNotification,
    WeddingInfoForm,
    MusicUploader,
    GalleryManager,
    RsvpManager
} from '../components/admin';

const AdminPanel: React.FC = () => {
    const navigate = useNavigate();
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const handleSuccess = (message: string) => {
        setSuccess(message);
        setTimeout(() => setSuccess(''), 3000);
    };

    const handleError = (message: string) => {
        setError(message);
        setTimeout(() => setError(''), 3000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-tan-50 via-white to-sage-50 py-12 px-4">
            <div className="max-w-5xl mx-auto">

                <AdminHeader />
                <MessageNotification success={success} error={error} />
                <WeddingInfoForm onSuccess={handleSuccess} onError={handleError} />
                <MusicUploader onSuccess={handleSuccess} onError={handleError} />
                <GalleryManager onSuccess={handleSuccess} onError={handleError} />
                <RsvpManager onSuccess={handleSuccess} onError={handleError} />
                <div className="text-center mt-8">
                    <button
                        onClick={() => navigate('/')}
                        className="btn-secondary"
                    >
                        <Home size={20} className="inline mr-2" />
                        Kembali ke Website
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;