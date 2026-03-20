import React from 'react';
import { NewsData } from './Agendaservice';
import { API_URLE } from '../Url';

interface NewsDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    news: NewsData | null;
}

const AgendaDetailModal: React.FC<NewsDetailModalProps> = ({ isOpen, onClose, news }) => {
    if (!isOpen || !news) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-lg shadow-lg p-6 w-11/12 md:w-3/4 max-h-[90vh] overflow-auto flex gap-6">
                {/* Image à gauche */}
                <div className="flex-shrink-0 w-1/3">
                    <img
                        src={`${API_URLE}/images/event/${news.image}`}
                        alt={news.name}
                        className="w-full h-48 object-cover rounded-md"
                    />
                </div>

                {/* Informations à droite */}
                <div className="flex-1 flex flex-col gap-3">
                    <h2 className="text-2xl font-bold">{news.name}</h2>
                    <p><strong>Type:</strong> {news.type}</p>
                    <p><strong>Description:</strong> {news.description}</p>
                    <p><strong>Date de début:</strong> {news.eventdate}</p>
                    <p><strong>Date de fin:</strong> {news.enddate}</p>

                    <div className="mt-4">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 graybackcolor text-white rounded hover:bg-blue-600 transition"
                        >
                            Fermer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AgendaDetailModal;
