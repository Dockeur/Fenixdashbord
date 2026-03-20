import React, { ChangeEvent, useEffect, useState } from 'react';
import { NewsData, updateNews } from './Agendaservice';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Author } from '../books-table/bookService';
import { API_URLE } from '../Url';
import { User } from '../navbar/AppNavbar';

interface NewsFormModalProps {
    isOpen: boolean;
    author: Author[];
    onClose: () => void;
    existingEvent?: NewsData | null;
    onUpdateSuccess: () => void;
}

const AgendaEdit: React.FC<NewsFormModalProps> = ({ isOpen, onClose, existingEvent, author, onUpdateSuccess }) => {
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
    const [parsedUser, setParsedUser] = useState<User | null>(null);

    useEffect(() => {
        const user = localStorage.getItem('user');
        if (user) setParsedUser(JSON.parse(user));
    }, []);

    useEffect(() => {
        if (existingEvent) {
            setName(existingEvent.name);
            setDescription(existingEvent.description);
            setEventdate(existingEvent.eventdate);
            setEnddate(existingEvent.enddate);
            setType(existingEvent.type);
            setFrome(existingEvent.frome);
            setAuthor_id(existingEvent.author_id);
            setImagePreview(existingEvent.image ? `${API_URLE}/images/event/${existingEvent.image}` : null);
        }
    }, [existingEvent]);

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
        if (!existingEvent) return;

        const data = new FormData();
        data.append('name', name);
        data.append('description', description);
        data.append('eventdate', eventdate);
        data.append('enddate', enddate);
        if (images) data.append('image', images);
        data.append('type', type);
        data.append('frome', frome);
        data.append('author_id', author_id);
        if (parsedUser?.id) data.append('user_id', parsedUser.id.toString());

        try {
            await updateNews(existingEvent.id, data);
            toast.success('Événement mis à jour avec succès !');
            setLoading(false);
            onUpdateSuccess();
        } catch (error) {
            toast.error('Erreur lors de la mise à jour. Réessayez.');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[999]">
            <ToastContainer />
            <div className="bg-white rounded-lg p-6 w-11/12 md:w-3/4 h-[95%] overflow-auto flex gap-6">
                {/* Image à gauche */}
                <div className="flex-shrink-0 w-1/3">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Image :</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 mb-2"
                    />
                    {imagePreview && (
                        <img
                            src={imagePreview}
                            alt="Prévisualisation"
                            className="w-full h-48 object-cover rounded-md"
                        />
                    )}
                </div>

                {/* Formulaire à droite */}
                <form className="flex-1 flex flex-col gap-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Nom *:</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="mt-1 block w-full h-10 px-2 border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Description *:</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            rows={4}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        />
                    </div>

                    <div className="flex gap-2">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700">Date de début *:</label>
                            <input
                                type="date"
                                value={eventdate}
                                onChange={(e) => setEventdate(e.target.value)}
                                required
                                className="mt-1 block w-full h-10 px-2 border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700">Date de fin *:</label>
                            <input
                                type="date"
                                value={enddate}
                                onChange={(e) => setEnddate(e.target.value)}
                                required
                                className="mt-1 block w-full h-10 px-2 border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Type *:</label>
                        <input
                            type="text"
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                            required
                            className="mt-1 block w-full h-10 px-2 border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Provenance *:</label>
                        <select
                            value={frome}
                            onChange={(e) => setFrome(e.target.value)}
                            required
                            className="border border-gray-300 rounded w-full p-2"
                        >
                            <option value="">Sélectionner</option>
                            <option value="interne">Interne</option>
                            <option value="externe">Externe</option>
                        </select>
                    </div>

                    {frome === 'externe' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Auteur :</label>
                            <select
                                value={author_id}
                                onChange={(e) => setAuthor_id(e.target.value)}
                                required
                                className="border border-gray-300 rounded w-full p-2"
                            >
                                <option value="">Sélectionner</option>
                                {author.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div className="flex justify-end gap-3 mt-4">
                        <button
                            type="submit"
                            className="graybackcolor text-white px-4 py-2 rounded-md"
                        >
                            {loading ? 'Chargement...' : 'Soumettre'}
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="orangebackcolor px-4 py-2 rounded-md text-white"
                        >
                            Annuler
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AgendaEdit;
