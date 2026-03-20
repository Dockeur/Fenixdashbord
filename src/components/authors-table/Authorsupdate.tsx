import React, { ChangeEvent, useEffect, useState } from 'react';
import { updateAuthor } from './authorservice';
import { toast } from 'react-toastify';
import { API_URLE } from '../Url';
import getCountries from 'react-select-country-list';
import Select from 'react-select';

interface Author {
  id?: number;
  name: string;
  gender: string;
  country: string;
  imageauthor: File | string | null;
  description: string;
  date_nais: string;
  email: string;
}

interface AuthorFormModalProps {
  isOpent: boolean;
  onCloser: () => void;
  authors: Author | null;
  refreshAuthors: () => void;
}

const Authorsupdate: React.FC<AuthorFormModalProps> = ({ isOpent, onCloser, authors, refreshAuthors }) => {
  const [formData, setFormData] = useState<Author>({
    id: undefined,
    name: '',
    gender: '',
    country: '',
    imageauthor: null,
    description: '',
    date_nais: '',
    email: '',
  });

  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const options = getCountries().getData();

  useEffect(() => {
    if (isOpent && authors) {
      setFormData({
        ...authors,
        imageauthor: null,
      });
      setImagePreview(
        authors.imageauthor
          ? `${API_URLE}/images/authors/${authors.imageauthor}`
          : null
      );
    } else if (!isOpent) {
      setFormData({
        id: undefined,
        name: '',
        gender: '',
        country: '',
        imageauthor: null,
        description: '',
        date_nais: '',
        email: '',
      });
      setImagePreview(null);
    }
  }, [isOpent, authors]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData((prev) => ({ ...prev, imageauthor: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.id) return;

    setLoading(true);
    const form = new FormData();
    form.append('name', formData.name);
    form.append('gender', formData.gender);
    form.append('country', formData.country);
    form.append('description', formData.description);
    form.append('date_nais', formData.date_nais);
    form.append('email', formData.email);
    if (formData.imageauthor instanceof File) {
      form.append('imageauthor', formData.imageauthor);
    }

    try {
      const imageName = await updateAuthor(formData.id.toString(), form);
      if (imageName) {
        setImagePreview(`${API_URLE}/images/authors/${imageName}`);
      }
      toast.success('Auteur modifié avec succès !');
      refreshAuthors();
      setTimeout(() => onCloser(), 1500);
    } catch (error) {
      toast.error("Une erreur s'est produite lors de la modification.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpent) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[999] overflow-y-auto py-10">
      <div className="bg-white w-[90%] md:w-[70%] rounded-lg shadow-xl relative mt-20 animate-fadeIn flex flex-col md:flex-row overflow-hidden">
        
        {/* Section image à gauche */}
        <div className="md:w-1/3 bg-gray-100 flex flex-col items-center justify-center p-6 border-r border-gray-200">
          <label htmlFor="image" className="cursor-pointer relative group">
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
              Modifier
            </div>
          </label>
          <input
            id="image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>

        {/* Section formulaire à droite */}
        <div className="md:w-2/3 p-6 space-y-4">
          <h2 className="text-xl font-bold mb-4 text-gray-800 text-center">
            Modifier cet auteur
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Ligne 1 : Nom et Sexe */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Nom *
                </label>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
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
                  value={formData.gender}
                  onChange={handleChange}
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
                value={options.find((opt) => opt.label === formData.country) || null}
                onChange={(selected: any) =>
                  setFormData((prev) => ({ ...prev, country: selected.label }))
                }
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

            {/* Description avec meilleur rendu */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                required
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
                  value={formData.date_nais}
                  onChange={handleChange}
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
                  value={formData.email}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
            </div>

            {/* Boutons */}
            <div className="flex justify-end space-x-3 mt-6">
              <button
                type="button"
                onClick={onCloser}
                className="bg-gray-400 hover:bg-gray-500 text-white py-2 px-4 rounded-lg transition"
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

export default Authorsupdate;
