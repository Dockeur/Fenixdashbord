import React from 'react';
import { NewsData } from './ContentUpdate';
import { API_URLE } from '../Url';

interface NewsDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  news: NewsData | null;
}

const NewsDetailModal: React.FC<NewsDetailModalProps> = ({ isOpen, onClose, news }) => {
  if (!isOpen || !news) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* HEADER */}
        <div className="relative">
          {news.image && (
            <img
              src={`${API_URLE}/images/news/${news.image}`}
              alt={news.name}
              className="w-full h-60 md:h-80 object-cover rounded-t-2xl"
            />
          )}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-gray-200 text-gray-700 rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-300 transition"
          >
            ×
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 flex flex-col gap-4">
          <h2 className="text-2xl font-bold text-gray-800">{news.name}</h2>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
              {news.type}
            </span>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              {news.frome}
            </span>
          </div>
          <p className="text-gray-700 whitespace-pre-line">{news.description}</p>
          <p className="text-gray-500 text-sm">
            <strong>Date de publication:</strong> {news.newsdate}
          </p>
          {news.author_id && (
            <p className="text-gray-500 text-sm">
              <strong>Auteur:</strong> {news.author_id}
            </p>
          )}

          {/* BOUTON FERMER */}
          <div className="flex justify-end mt-4">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetailModal;
