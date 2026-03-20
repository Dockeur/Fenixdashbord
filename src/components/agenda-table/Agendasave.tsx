import React, { ChangeEvent, useState } from 'react';
import { saveNews } from './Agendaservice';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Author } from '../books-table/bookService';

interface AgendaFormModalProps {
  isOpen: boolean;
  author: Author[];
  onClose: () => void;
}

const Agendasave: React.FC<AgendaFormModalProps> = ({ isOpen, onClose, author }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [eventdate, setEventdate] = useState('');
  const [enddate, setEnddate] = useState('');
  const [images, setImages] = useState<File | null>(null);
  const [type, setType] = useState('');
  const [frome, setFrome] = useState('');
  const [author_id, setAuthor_id] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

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
    data.append('eventdate', eventdate);
    data.append('enddate', enddate);
    if (images) data.append('image', images);
    data.append('type', type);
    data.append('frome', frome);
    data.append('author_id', author_id);
    data.append('user_id', "1");

    try {
      await saveNews(data);
      toast.success('Événement enregistré avec succès !');
      setLoading(false);
      setTimeout(() => window.location.reload(), 1000);
    } catch (error) {
      toast.error('Erreur lors de l’enregistrement. Veuillez réessayer.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[999]">
      <ToastContainer />
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 flex flex-col md:flex-row gap-6">
        {/* Image à gauche */}
        <div className="md:w-1/3 flex flex-col items-center gap-4">
          <label className="block text-sm font-medium text-gray-700">Image:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Aperçu"
              className="mt-2 h-48 w-full object-cover rounded-md"
            />
          )}
        </div>

        {/* Formulaire à droite */}
        <form onSubmit={handleSubmit} className="md:w-2/3 flex flex-col gap-4">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Ajouter un Événement</h2>

          <input
            type="text"
            placeholder="Nom *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
          />

          <textarea
            placeholder="Description *"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            required
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              type="date"
              value={eventdate}
              onChange={(e) => setEventdate(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              value={enddate}
              onChange={(e) => setEnddate(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <input
            type="text"
            placeholder="Type *"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
          />

          <select
            value={frome}
            onChange={(e) => setFrome(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Provenance *</option>
            <option value="interne">Interne</option>
            <option value="externe">Externe</option>
          </select>

          {frome === "externe" && (
            <select
              value={author_id}
              onChange={(e) => setAuthor_id(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Sélectionner un auteur</option>
              {author.map((a) => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          )}

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="submit"
              className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition"
            >
              {loading ? 'Chargement...' : 'Soumettre'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Agendasave;
