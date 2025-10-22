import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye } from 'lucide-react';

const AdminHeader: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="glass-card p-8 mb-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="font-serif text-4xl font-bold text-forest-900 mb-2">
                        🎨 Admin Panel
                    </h1>
                    <p className="text-brown-600">
                        Edit semua data undangan pernikahan
                    </p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => navigate('/')}
                        className="btn-secondary flex items-center gap-2"
                    >
                        <Eye size={20} />
                        Preview Website
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminHeader;