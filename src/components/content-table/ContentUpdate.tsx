import React, { ChangeEvent, useEffect, useState } from 'react';
import { updateNews } from './contentservice';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Author } from '../books-table/bookService';
import { API_URLE } from '../Url';

interface NewsFormModalProps {
  isOpen: boolean;
  author: Author[];
  onClose: () => void;
  newsData: NewsData | null;
   onUpdateSuccess: () => void;
}

export interface NewsData {
  id: number;
  name: string;
  description: string;
  newsdate: string;
  image: File | null;
  type: string;
  frome: string;
  user_id: string;
  author_id: string;
}

const ContentUpdate: React.FC<NewsFormModalProps> = ({ isOpen, onClose, author, newsData,  onUpdateSuccess }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [newsdate, setNewsdate] = useState('');
  const [images, setImages] = useState<File | null>(null);
  const [type, setType] = useState('');
  const [frome, setFrome] = useState('');
  const [author_id, setAuthor_id] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (newsData) {
      setName(newsData.name);
      setDescription(newsData.description);
      setNewsdate(newsData.newsdate);
      setType(newsData.type);
      setFrome(newsData.frome);
      setAuthor_id(newsData.author_id);
      setImagePreview(newsData.image ? `${API_URLE}/images/news/${newsData.image}` : null);
    }
  }, [newsData]);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setImages(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData();
    data.append('name', name);
    data.append('description', description);
    data.append('newsdate', newsdate);
    if (images) data.append('image', images);
    data.append('type', type);
    data.append('frome', frome);
    data.append('user_id', '1');
    data.append('author_id', author_id);

    try {
      if (newsData?.id != null) {
        await updateNews(newsData.id.toString(), data);
      }
      toast.success('Actualité mise à jour avec succès !');
      setLoading(false);
      onUpdateSuccess()
    } catch {
      toast.error('Erreur lors de la mise à jour. Veuillez réessayer.');
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[999]">
      <ToastContainer />
      <div className="bg-white w-[70%] max-h-[95%] rounded-2xl shadow-2xl p-6 overflow-y-auto border-t-4 border-orange-500 flex flex-col md:flex-row gap-6">
        {/* IMAGE À GAUCHE */}
        <div className="md:w-1/3 flex flex-col items-center">
          <label htmlFor="images" className="cursor-pointer w-40 h-56 relative">
            <div className="w-full h-full rounded-md overflow-hidden border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition-all">
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <span className="text-gray-400 text-center">Choisir une image</span>
              )}
            </div>
            <input type="file" id="images" accept="image/*" onChange={handleImageChange} className="hidden" />
          </label>
          <p className="text-xs text-gray-500 mt-2 text-center">Format recommandé : 400x300 px</p>
        </div>

        {/* FORMULAIRE À DROITE */}
        <form onSubmit={handleSubmit} className="md:w-2/3 flex flex-col gap-4">
          <h2 className="text-2xl font-semibold mb-4">Mettre à jour l'Actualité</h2>

          <div>
            <label className="block text-sm font-medium mb-1">Nom *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description *</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none resize-y max-h-40 overflow-y-auto"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Date *</label>
              <input
                type="date"
                value={newsdate}
                onChange={(e) => setNewsdate(e.target.value)}
                required
                className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Type *</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                required
                className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
              >
                <option value="">Sélectionner...</option>
                <option value="Nouvelles Publications">Nouvelles Publications</option>
                <option value="Prix Littéraires">Prix Littéraires</option>
                <option value="Critiques Littéraires">Critiques Littéraires</option>
                <option value="Événements Littéraires">Événements Littéraires</option>
                <option value="Interviews d'Auteurs">Interviews d'Auteurs</option>
                <option value="Tendances Littéraires">Tendances Littéraires</option>
                <option value="Adaptations Cinématographiques">Adaptations Cinématographiques</option>
                <option value="Littérature et Société">Littérature et Société</option>
                <option value="Littérature Internationale">Littérature Internationale</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Provenance *</label>
              <select
                value={frome}
                onChange={(e) => setFrome(e.target.value)}
                required
                className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
              >
                <option value="">Sélectionner</option>
                <option value="interne">Interne</option>
                <option value="externe">Externe</option>
              </select>
            </div>

            {frome === 'externe' && (
              <div>
                <label className="block text-sm font-medium mb-1">Auteur</label>
                <select
                  value={author_id}
                  onChange={(e) => setAuthor_id(e.target.value)}
                  className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
                >
                  <option value="">Sélectionner</option>
                  {author.map((item) => (
                    <option key={item.id} value={item.id}>{item.name}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              type="submit"
              className="graybackcolor text-white px-6 py-2 rounded-lg hover:opacity-90 transition-all"
            >
              {loading ? 'Chargement...' : 'Mettre à jour'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="orangebackcolor text-white px-6 py-2 rounded-lg hover:opacity-90 transition-all"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContentUpdate;
