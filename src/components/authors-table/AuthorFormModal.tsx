import React, { ChangeEvent, useState } from 'react';
import { createAuthor } from './authorservice';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import getCountries from 'react-select-country-list';
import Select from 'react-select';

interface AuthorFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthorFormModal: React.FC<AuthorFormModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState<string>('');
  const [gender, setGender] = useState<string>('');
  const [country, setCountry] = useState<string>('');
  const [imageauthor, setImageAuthor] = useState<File | null>(null);
  const [description, setDescription] = useState<string>('');
  const [date_nais, setDate_nais] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const options = getCountries().getData();

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setImageAuthor(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('gender', gender);
    formData.append('country', country);
    if (imageauthor) formData.append('imageauthor', imageauthor);
    formData.append('description', description);
    formData.append('date_nais', date_nais);
    formData.append('email', email);

    try {
      await createAuthor(formData);
      toast.success('Auteur enregistré avec succès !');
      setTimeout(() => {
        onClose();
        window.location.reload();
      }, 1500);
    } catch (error) {
      toast.error('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[999] overflow-y-auto py-10">
      <ToastContainer />
      <div className="bg-white w-[90%] md:w-[70%] rounded-lg shadow-xl relative mt-20 animate-fadeIn flex flex-col md:flex-row overflow-hidden">

        {/* Image à gauche */}
        <div className="md:w-1/3 bg-gray-100 flex flex-col items-center justify-center p-6 border-r border-gray-200">
          <label htmlFor="imageauthor" className="cursor-pointer relative group">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Preview"
                className="w-40 h-40 rounded-full object-cover shadow-lg border-4 border-orange-500 group-hover:opacity-90 transition"
              />
            ) : (
              <div className="w-40 h-40 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 border-2 border-gray-300">
                Photo
              </div>
            )}
            <div className="absolute bottom-2 right-2 bg-orange-600 text-white p-2 rounded-full text-xs opacity-0 group-hover:opacity-100 transition">
              Ajouter
            </div>
          </label>
          <input
            id="imageauthor"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>

        {/* Formulaire à droite */}
        <div className="md:w-2/3 p-6 space-y-4">
          <h2 className="text-xl font-bold mb-4 text-gray-800 text-center">Ajouter un auteur</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nom & Sexe */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Nom *
                </label>
                <input
                  id="name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="border border-gray-300 rounded-lg w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
                  Sexe
                </label>
                <select
                  id="gender"
                  name="gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="border border-gray-300 rounded-lg w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
                >
                  <option value="">Sélectionnez le sexe</option>
                  <option value="Masculin">Masculin</option>
                  <option value="Feminin">Féminin</option>
                </select>
              </div>
            </div>

            {/* Pays */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Pays</label>
              <Select
                options={options}
                getOptionLabel={(option) => option.label}
                getOptionValue={(option) => option.value}
                value={options.find((opt) => opt.label === country) || null}
                onChange={(selected: any) => setCountry(selected.label)}
                styles={{
                  control: (base) => ({
                    ...base,
                    borderRadius: '8px',
                    borderColor: '#d1d5db',
                    boxShadow: 'none',
                    '&:hover': { borderColor: '#fb923c' },
                  }),
                }}
              />
            </div>

            {/* Description lisible */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={5}
                className="border border-gray-300 rounded-lg w-full p-3 focus:ring-2 focus:ring-orange-500 outline-none bg-gray-50 leading-relaxed text-gray-700"
                placeholder="Décrivez brièvement l’auteur..."
              />
            </div>

            {/* Date et Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="date_nais" className="block text-sm font-medium text-gray-700">
                  Date de naissance
                </label>
                <input
                  type="date"
                  id="date_nais"
                  name="date_nais"
                  value={date_nais}
                  onChange={(e) => setDate_nais(e.target.value)}
                  className="border border-gray-300 rounded-lg w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border border-gray-300 rounded-lg w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
            </div>

            {/* Boutons */}
            <div className="flex justify-end space-x-3 mt-6">
              <button
                type="button"
                className="bg-gray-400 hover:bg-gray-500 text-white py-2 px-4 rounded-lg transition"
                onClick={onClose}
              >
                Annuler
              </button>
              <button
                type="submit"
                className="bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-lg transition"
              >
                {loading ? 'Chargement...' : 'Soumettre'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthorFormModal;
