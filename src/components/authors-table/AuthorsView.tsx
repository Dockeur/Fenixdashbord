import React from 'react';
import { Author } from '../books-table/bookService';
import { API_URLE } from '../Url';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  author?: Author | null;
}

const AuthorsView: React.FC<ModalProps> = ({ isOpen, onClose, author }) => {
  if (!isOpen || !author) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-[999] py-10 overflow-y-auto">
      <div className="bg-white w-[45%] max-h-[95%] rounded-2xl shadow-2xl p-6 overflow-y-auto relative border-t-4 border-orange-500">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">Détail de l'auteur</h2>

        {/* Image */}
        <div className="flex flex-col items-center mb-6">
          <img
            src={`${API_URLE}/images/authors/${author.imageauthor}`}
            alt={author.name}
            className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-gray-100"
          />
          <h3 className="text-xl font-semibold text-gray-800 mt-4">{author.name}</h3>
          <p className="text-sm text-gray-500">{author.country}</p>
        </div>

        {/* Informations principales */}
        <div className="space-y-3 text-gray-700">
          <div className="grid grid-cols-2 gap-3">
            <p><strong>ID :</strong> {author.id}</p>
            <p><strong>Sexe :</strong> {author.gender || '—'}</p>
            <p><strong>Email :</strong> {author.email || '—'}</p>
            <p><strong>Date de naissance :</strong> {author.date_nais || '—'}</p>
          </div>

          <div className="mt-4">
            <h4 className="text-base font-semibold text-gray-800 mb-2">Description</h4>
            <p className="text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-lg border border-gray-200">
              {author.description || 'Aucune description disponible.'}
            </p>
          </div>

          {/* Livres de l’auteur */}
          <div className="mt-6">
            <h4 className="text-base font-semibold text-gray-800 mb-3">Tous ses livres</h4>
            {author.books && author.books.length > 0 ? (
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                {author.books.map((book) => (
                  <li key={book.id}>{book.title}</li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 italic">Aucun livre enregistré pour cet auteur.</p>
            )}
          </div>
        </div>

        {/* Bouton de fermeture */}
        <div className="flex justify-end mt-8">
          <button
            onClick={onClose}
            className="graybackcolor text-white px-5 py-2 rounded-lg hover:opacity-90 transition-all"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthorsView;
