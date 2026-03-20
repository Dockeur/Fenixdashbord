import React, { ChangeEvent, useEffect, useState } from 'react';
import { updateBook } from './bookService';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { User } from '../navbar/AppNavbar';
import { API_URLE } from '../Url';
import { MultiSelect } from 'primereact/multiselect';

interface Author {
  id: number;
  name: string;
}

interface BookFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  authors: Author[];
  book: any;
  onUpdateSuccess: () => void;
}

const Updatebook: React.FC<BookFormModalProps> = ({ isOpen, onClose, authors, book, onUpdateSuccess }) => {
  const [title, setTitle] = useState('');
  const [isbn, setIsbn] = useState(''); // ✅ Nouveau champ ISBN
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [language, setLanguage] = useState('');
  const [statut, setStatut] = useState('');
  const [niveau, setNiveau] = useState('');
  const [pubDate, setPubDate] = useState('');
  const [price_p, setPrice_p] = useState<number | string>('');
  const [price_n, setPrice_n] = useState<number | string>('');
  const [authorId, setAuthorId] = useState<number[]>([]);
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [parsedUser, setParsedUser] = useState<User | null>(null);

  useEffect(() => {
    if (book) {
      setTitle(book.title);
      setIsbn(book.isbn || ''); // ✅ Charger l'ISBN
      setDescription(book.description);
      setCategory(book.category);
      setLanguage(book.language);
      setStatut(book.status);
      setNiveau(book.niveau);
      setPubDate(book.pub_date);
      setPrice_p(book.price_p);
      setPrice_n(book.price_n);
      const authorIds = book.authors.map((a: any) => a.id);
      setAuthorId(authorIds);
      setImagePreview(`${API_URLE}/images/books/${book.image}`);
      setImage(null);
    }
  }, [book]);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) setParsedUser(JSON.parse(user));
  }, []);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      const file = e.target.files[0];
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append('title', title);
    formData.append('isbn', isbn); // ✅ Ajouter l'ISBN
    formData.append('description', description);
    formData.append('category', category);
    formData.append('language', language);
    if (image) formData.append('image', image);
    formData.append('status', statut);
    formData.append('niveau', niveau);
    formData.append('pub_date', pubDate);
    formData.append('price_p', String(price_p));
    formData.append('price_n', String(price_n));
    formData.append('user_id', String(parsedUser?.id));
    formData.append('author_id', String(authorId));

    try {
      await updateBook(book.id, formData);
      toast.success('Livre modifié avec succès !');
      onClose();
      onUpdateSuccess();
    } catch {
      toast.error('Une erreur est survenue lors de la modification.');
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-[999] py-10 overflow-y-auto">
      <ToastContainer />
      <div className="bg-white w-[70%] max-h-[95%] rounded-2xl shadow-2xl p-6 overflow-y-auto border-t-4 border-orange-500">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-700">✏️ Modifier le livre</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl font-bold">×</button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-6">
          {/* IMAGE À GAUCHE */}
          <div className="md:w-1/3 flex flex-col items-center">
            <label htmlFor="image" className="cursor-pointer relative w-40 h-56">
              <div className="w-full h-full rounded-md overflow-hidden border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition-all">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-gray-400 text-sm text-center">Choisir une image</span>
                )}
              </div>
              <input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
            <p className="text-xs text-gray-500 mt-2 text-center">Format recommandé : 400x600 px</p>
          </div>

          {/* INPUTS À DROITE */}
          <div className="md:w-2/3 flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Titre *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>

            {/* ✅ Nouveau champ ISBN */}
            <div>
              <label className="block text-sm font-medium mb-1">ISBN</label>
              <input
                type="text"
                value={isbn}
                onChange={(e) => setIsbn(e.target.value)}
                className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
                placeholder="Ex: 978-3-16-148410-0"
                maxLength={17}
              />
              <p className="text-xs text-gray-500 mt-1">
                Format ISBN-10 ou ISBN-13
              </p>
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
                <label className="block text-sm font-medium mb-1">Catégorie</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
                >
                  <option value="">Sélectionner</option>
                  <option value="Développement personnel">Développement personnel</option>
                  <option value="Histoire et culture">Histoire et culture</option>
                  <option value="Science et technologie">Science et technologie</option>
                  <option value="Arts et loisirs">Arts et loisirs</option>
                  <option value="Éducation et pédagogie">Éducation et pédagogie</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Langue</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
                >
                  <option value="">Sélectionner</option>
                  <option value="Français">Français</option>
                  <option value="Anglais">Anglais</option>
                  <option value="Espagnol">Espagnol</option>
                  <option value="Allemand">Allemand</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">Statut</label>
                <select
                  value={statut}
                  onChange={(e) => setStatut(e.target.value)}
                  className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
                >
                  <option value="">Sélectionner</option>
                  <option value="Nouveauté">Nouveauté</option>
                  <option value="À paraître">À paraître</option>
                  <option value="Meilleure vente">Meilleure vente</option>
                  <option value="En promotion">En promotion</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Niveau</label>
                <select
                  value={niveau}
                  onChange={(e) => setNiveau(e.target.value)}
                  className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
                >
                  <option value="">Sélectionner</option>
                  <option value="Étudiant">Étudiant</option>
                  <option value="Professionnel">Professionnel</option>
                  <option value="Chercheur">Chercheur</option>
                  <option value="Lecteur passionné">Lecteur passionné</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">Date de publication</label>
                <input
                  type="date"
                  value={pubDate}
                  onChange={(e) => setPubDate(e.target.value)}
                  className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Auteur(s)</label>
                <MultiSelect
                  value={authors.filter(a => authorId.includes(a.id))}
                  onChange={(e) => setAuthorId(e.value.map((a: any) => a.id))}
                  options={authors}
                  optionLabel="name"
                  placeholder="Sélectionner l'auteur"
                  maxSelectedLabels={3}
                  className="border border-gray-300 rounded w-full p-2"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">Prix numérique (€)</label>
                <input
                  type="number"
                  value={price_n}
                  onChange={(e) => setPrice_n(e.target.value)}
                  className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Prix physique (€)</label>
                <input
                  type="number"
                  value={price_p}
                  onChange={(e) => setPrice_p(e.target.value)}
                  className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
            </div>

            {/* BOUTONS */}
            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="orangebackcolor text-white px-6 py-2 rounded-lg hover:opacity-90 transition-all"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="graybackcolor text-white px-6 py-2 rounded-lg hover:opacity-90 transition-all"
              >
                {loading ? 'Chargement...' : 'Mettre à jour'}
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
};

export default Updatebook;