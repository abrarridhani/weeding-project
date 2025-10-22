import React, { useState, useEffect } from 'react';
import { Users, MessageCircle, CheckCircle, XCircle, Clock, Loader } from 'lucide-react';
import { collection, getDocs, orderBy, query, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase';

interface RsvpManagerProps {
    onSuccess: (message: string) => void;
    onError: (message: string) => void;
}

const RsvpManager: React.FC<RsvpManagerProps> = ({ onSuccess, onError }) => {

    const [rsvpList, setRsvpList] = useState<any[]>([]);
    const [loadingRsvp, setLoadingRsvp] = useState(false);

    useEffect(() => {
        loadRsvpData();
    }, []);

    const loadRsvpData = async () => {
        try {
            setLoadingRsvp(true);
            const q = query(
                collection(db, 'rsvp'),
                orderBy('timestamp', 'desc')
            );
            const querySnapshot = await getDocs(q);

            const rsvpData: any[] = [];
            querySnapshot.forEach((doc) => {
                rsvpData.push({
                    id: doc.id,
                    ...doc.data()
                });
            });

            setRsvpList(rsvpData);
        } catch (error) {
            console.error('Error loading RSVP:', error);
            onError('❌ Gagal memuat data RSVP');
        } finally {
            setLoadingRsvp(false);
        }
    };

    const deleteRsvp = async (id: string) => {
        if (!confirm('Yakin mau hapus RSVP ini?')) return;

        try {
            await deleteDoc(doc(db, 'rsvp', id));
            await loadRsvpData();
            onSuccess('✅ RSVP berhasil dihapus!');
        } catch (error) {
            console.error('Error deleting RSVP:', error);
            onError('❌ Gagal hapus RSVP');
        }
    };

    return (
        <div className="wedding-card p-8 mb-8">
            <h2 className="font-serif text-2xl font-bold text-forest-900 mb-6 flex items-center gap-2">
                <Users size={24} />
                Management RSVP ({rsvpList.length})
            </h2>

            {loadingRsvp ? (
                <div className="text-center py-8">
                    <Loader className="animate-spin mx-auto mb-4 text-forest-700" size={40} />
                    <p className="text-forest-800">Loading RSVP data...</p>
                </div>
            ) : (
                <>

                    <div className="grid md:grid-cols-4 gap-4 mb-6">
                        <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4 text-center">
                            <CheckCircle className="text-green-600 mx-auto mb-2" size={24} />
                            <p className="text-green-800 font-semibold">Hadir</p>
                            <p className="text-2xl font-bold text-green-700">
                                {rsvpList.filter(r => r.attendance === 'hadir').length}
                            </p>
                        </div>
                        <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 text-center">
                            <XCircle className="text-red-600 mx-auto mb-2" size={24} />
                            <p className="text-red-800 font-semibold">Tidak Hadir</p>
                            <p className="text-2xl font-bold text-red-700">
                                {rsvpList.filter(r => r.attendance === 'tidak_hadir').length}
                            </p>
                        </div>
                        <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-4 text-center">
                            <Clock className="text-yellow-600 mx-auto mb-2" size={24} />
                            <p className="text-yellow-800 font-semibold">Ragu</p>
                            <p className="text-2xl font-bold text-yellow-700">
                                {rsvpList.filter(r => r.attendance === 'ragu').length}
                            </p>
                        </div>
                        <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-4 text-center">
                            <Users className="text-blue-600 mx-auto mb-2" size={24} />
                            <p className="text-blue-800 font-semibold">Total Tamu</p>
                            <p className="text-2xl font-bold text-blue-700">
                                {rsvpList.reduce((sum, r) => sum + (r.attendance === 'hadir' ? r.guestCount || 1 : 0), 0)}
                            </p>
                        </div>
                    </div>


                    <div className="max-h-96 overflow-y-auto space-y-3">
                        {rsvpList.map((rsvp) => (
                            <div key={rsvp.id} className="border-2 border-brown-200 rounded-xl p-4 bg-white">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            {rsvp.attendance === 'hadir' && <CheckCircle className="text-green-600" size={20} />}
                                            {rsvp.attendance === 'tidak_hadir' && <XCircle className="text-red-600" size={20} />}
                                            {rsvp.attendance === 'ragu' && <Clock className="text-yellow-600" size={20} />}
                                            <h5 className="font-bold text-forest-900">{rsvp.name}</h5>
                                            {rsvp.attendance === 'hadir' && (
                                                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                                                    {rsvp.guestCount || 1} orang
                                                </span>
                                            )}
                                        </div>
                                        <div className="text-sm text-brown-600 mb-2">
                                            <p>📞 {rsvp.phoneNumber || 'Tidak ada nomor'}</p>
                                            <p>📅 {rsvp.timestamp?.toDate ?
                                                rsvp.timestamp.toDate().toLocaleString('id-ID') :
                                                new Date(rsvp.timestamp).toLocaleString('id-ID')
                                            }</p>
                                        </div>
                                        {rsvp.message && (
                                            <div className="bg-tan-50 rounded-lg p-3 border border-brown-200">
                                                <div className="flex items-start gap-2">
                                                    <MessageCircle className="text-gold-600 mt-1 flex-shrink-0" size={16} />
                                                    <p className="text-sm text-brown-800 italic">"{rsvp.message}"</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <button
                                        onClick={() => deleteRsvp(rsvp.id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition-colors text-sm ml-4"
                                    >
                                        🗑️ Hapus
                                    </button>
                                </div>
                            </div>
                        ))}
                        {rsvpList.length === 0 && (
                            <div className="text-center py-12">
                                <Users className="text-brown-300 mx-auto mb-3" size={48} />
                                <p className="text-brown-500">Belum ada RSVP yang masuk</p>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default RsvpManager;