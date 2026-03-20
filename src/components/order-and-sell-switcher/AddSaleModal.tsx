import React, { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { User } from '../navbar/AppNavbar';
import LoadingModal from '../LoadingModal';
import { createOrder } from './Orderservice';

export interface Book {
    id: number;
    title: string;
    price_n: string;
    price_p: string;
}

interface AddSaleModalProps {
    isOpen: boolean;
    onClose: () => void;
    books: Book[];
}

const AddSaleModal: React.FC<AddSaleModalProps> = ({ isOpen, onClose, books }) => {
    const [saleDate, setSaleDate] = useState<string>('');
    const [paiementType, setPaiementType] = useState<string>('');
    const [totalPrice, setTotalPrice] = useState<number | ''>('');
    const [unitPrice, setUnitPrice] = useState<number | ''>('');
    const [status, setStatus] = useState<string>('');
    const [quantity, setQuantity] = useState<number>(1);
    const [typeBook, setTypeBook] = useState<string>('');
    const [bookId, setBookId] = useState<number | ''>('');
    const [loading, setLoading] = useState(false);
    const [parsedUser, setParsedUser] = useState<User | null>(null);

    useEffect(() => {
        const user = localStorage.getItem('user');
        if (user) setParsedUser(JSON.parse(user));
    }, []);

    const handleBookChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedBookId = Number(e.target.value);
        setBookId(selectedBookId);

        const selectedBook = books.find(book => book.id === selectedBookId);
        if (selectedBook) {
            const price = typeBook === 'physique' ? Number(selectedBook.price_p) : Number(selectedBook.price_n);
            setUnitPrice(price);
            setTotalPrice(price * (quantity || 1));
        } else {
            setUnitPrice('');
            setTotalPrice('');
        }
    };

    const handleTypeBookChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedType = e.target.value;
        setTypeBook(selectedType);

        const selectedBook = books.find(book => book.id === bookId);
        if (selectedBook) {
            const price = selectedType === 'physique' ? Number(selectedBook.price_p) : Number(selectedBook.price_n);
            setUnitPrice(price);
            setTotalPrice(price * (quantity || 1));
        }
    };

    const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const qty = Number(e.target.value);
        setQuantity(qty);
        setTotalPrice(unitPrice ? unitPrice * qty : '');
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!parsedUser) return;

        setLoading(true);

        const saleData = {
            sale_date: saleDate,
            paiement_type: paiementType,
            total_price: totalPrice,
            status,
            quantity,
            type_book: typeBook,
            book_id: bookId,
            user_id: parsedUser.id,
        };

        try {
            await createOrder(saleData);
            toast.success('Vente enregistrée avec succès !');
            setTimeout(() => onClose(), 2000);
            setTimeout(() => window.location.reload(), 1000);
        } catch (error) {
            toast.error('Erreur lors de l\'enregistrement.');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black bg-opacity-50">
            {loading && <LoadingModal />}
            <ToastContainer />
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-xl max-h-[95vh] overflow-auto">
                <h2 className="text-2xl font-bold mb-6">Ajouter une Vente</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Date de vente</label>
                            <input type="date" value={saleDate} onChange={e => setSaleDate(e.target.value)} required
                                className="block w-full border border-gray-300 rounded-md p-2" />
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Type de livre</label>
                            <select value={typeBook} onChange={handleTypeBookChange} required
                                className="block w-full border border-gray-300 rounded-md p-2">
                                <option value="">Sélectionner</option>
                                <option value="physique">Physique</option>
                                <option value="numerique">Numérique</option>
                            </select>
                        </div>
                    </div>


                    <div className="mb-4 relative z-50">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Livre</label>
                        <select
                            value={bookId}
                            onChange={handleBookChange}
                            required
                            className="block w-full border border-gray-300 rounded-md p-2 bg-white"
                        >
                            <option value="">Sélectionner un livre</option>
                            {books.map(book => (
                                <option key={book.id} value={book.id}>{book.title}</option>
                            ))}
                        </select>
                    </div>


                    <div className="flex flex-col md:flex-row gap-4">
                        {/* <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Livre</label>
                            <select value={bookId} onChange={handleBookChange} required
                                className="block w-full border border-gray-300 rounded-md p-2">
                                <option value="">Sélectionner un livre</option>
                                {books.map(book => <option key={book.id} value={book.id}>{book.title}</option>)}
                            </select>
                        </div> */}
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Prix unitaire</label>
                            <input type="number" value={unitPrice || ''} readOnly
                                className="block w-full border border-gray-300 rounded-md p-2" />
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Quantité</label>
                            <input type="number" value={quantity} onChange={handleQuantityChange} required
                                className="block w-full border border-gray-300 rounded-md p-2" />
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Prix total</label>
                            <input type="number" value={totalPrice || ''} readOnly
                                className="block w-full border border-gray-300 rounded-md p-2" />
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Type de paiement</label>
                            <select value={paiementType} onChange={e => setPaiementType(e.target.value)} required
                                className="block w-full border border-gray-300 rounded-md p-2">
                                <option value="">Sélectionner</option>
                                <option value="OM">Orange Money</option>
                                <option value="MOMO">Mtn Money</option>
                                <option value="paypal">Paypal</option>
                            </select>
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
                            <select value={status} onChange={e => setStatus(e.target.value)} required
                                className="block w-full border border-gray-300 rounded-md p-2">
                                <option value="">Sélectionner</option>
                                <option value="encours">Encours</option>
                                <option value="terminée">Terminée</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end gap-2 mt-4">
                        <button type="button" onClick={onClose}
                            className="orangebackcolor text-white px-4 py-2 rounded-md hover:opacity-90">Annuler</button>
                        <button type="submit"
                            className="graybackcolor text-white px-4 py-2 rounded-md hover:bg-blue-600">Ajouter</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddSaleModal;
