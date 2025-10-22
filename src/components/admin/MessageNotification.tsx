import React from 'react';

interface MessageNotificationProps {
    success?: string;
    error?: string;
}

const MessageNotification: React.FC<MessageNotificationProps> = ({ success, error }) => {
    if (!success && !error) return null;

    return (
        <>
            {/* Success Messages */}
            {success && (
                <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4 mb-6 animate-scale-in">
                    <p className="text-green-800 font-semibold text-center">{success}</p>
                </div>
            )}

            {/* Error Messages */}
            {error && (
                <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 mb-6 animate-scale-in">
                    <p className="text-red-800 font-semibold text-center">{error}</p>
                </div>
            )}
        </>
    );
};

export default MessageNotification;