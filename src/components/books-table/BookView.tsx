import React from 'react';
import { Book } from '../books-table/bookService';
import { API_URLE } from '../Url';

interface Author {
  id: number;
  name: string;
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  book?: Book | null;
  authors?: Author[];
}

const BooksView: React.FC<ModalProps> = ({ isOpen, onClose, book}) => {
  if (!isOpen || !book) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black bg-opacity-30 overflow-y-auto py-10">
      <div className="bg-white rounded-xl shadow-xl w-11/12 md:w-3/4 lg:w-2/3 flex flex-col md:flex-row overflow-hidden max-h-[90vh]">
        {/* Image côté gauche */}
        <div className="md:w-1/3 w-full h-64 md:h-auto flex-shrink-0">
          <img
            src={`${API_URLE}/images/books/${book.image}`}
            alt={book.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Informations côté droit */}
        <div className="md:w-2/3 w-full p-6 flex flex-col justify-between overflow-hidden">
          <div className="overflow-y-auto max-h-[75vh] pr-2 space-y-4">
            <h2 className="text-2xl font-bold mb-2">{book.title}</h2>

            <div>
              <p className="font-semibold mb-1">Description:</p>
              <p className="text-gray-700">{book.description}</p>
            </div>

            <div>
              <p className="font-semibold mb-1">Catégorie:</p>
              <p className="text-gray-700">{book.category}</p>
            </div>

            <div>
              <p className="font-semibold mb-1">Langue:</p>
              <p className="text-gray-700">{book.language}</p>
            </div>

            <div>
              <p className="font-semibold mb-1">Status:</p>
              <p className="text-gray-700">{book.status}</p>
            </div>

            <div>
              <p className="font-semibold mb-1">Niveau:</p>
              <p className="text-gray-700">{book.niveau}</p>
            </div>

            <div>
              <p className="font-semibold mb-1">Date de publication:</p>
              <p className="text-gray-700">{book.pub_date}</p>
            </div>

            <div>
              <p className="font-semibold mb-1">Prix numérique:</p>
              <p className="text-gray-700">{book.price_n}</p>
            </div>

            <div>
              <p className="font-semibold mb-1">Prix physique:</p>
              <p className="text-gray-700">{book.price_p}</p>
            </div>

            {/* {authors && authors.length > 0 && (
              <div>
                <p className="font-semibold mb-1">Auteur(s):</p>
                <ul className="list-disc list-inside text-gray-700">
                  {authors.map(author => (
                    <li key={author.id}>{author.name}</li>
                  ))}
                </ul>
              </div>
            )} */}
          </div>

          {/* Bouton fermer */}
          <div className="mt-4 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BooksView;
