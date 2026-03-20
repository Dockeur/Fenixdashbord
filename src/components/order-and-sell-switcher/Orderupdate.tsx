import React, { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import LoadingModal from '../LoadingModal';
import { updateOrder } from './Orderservice';
import { Book } from './AddSaleModal';

interface UpdateSaleModalProps {
    isOpen: boolean;
    onClose: () => void;
    books: Book[];
    existingSale: any;
    onUpdateSuccess: () => void;
}

const UpdateSaleModal: React.FC<UpdateSaleModalProps> = ({ isOpen, onClose, books, existingSale , onUpdateSuccess}) => {
    const [saleDate, setSaleDate] = useState('');
    const [paiementType, setPaiementType] = useState('');
    const [totalPrice, setTotalPrice] = useState('');
    const [unitPrice, setUnitPrice] = useState<number | ''>('');
    const [status, setStatus] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [typeBook, setTypeBook] = useState('');
    const [bookId, setBookId] = useState<number | ''>('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (existingSale) {
            setSaleDate(existingSale.sale_date);
            setPaiementType(existingSale.paiement_type);
            setTotalPrice(existingSale.total_price);
            setStatus(existingSale.status);
            setQuantity(existingSale.quantity);
            setTypeBook(existingSale.type_book);
            setBookId(existingSale.book_id);
        }
    }, [existingSale]);

    const handleBookChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedBookId = Number(e.target.value);
        setBookId(selectedBookId);
        const selectedBook = books.find(b => b.id === selectedBookId);
        if (selectedBook) {
            const price = typeBook === 'physique' ? Number(selectedBook.price_p) : Number(selectedBook.price_n);
            setUnitPrice(price);
            setTotalPrice((price * quantity).toString());
        } else {
            setUnitPrice('');
            setTotalPrice('');
        }
    };

    const handleTypeBookChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedType = e.target.value;
        setTypeBook(selectedType);
        const selectedBook = books.find(b => b.id === bookId);
        if (selectedBook) {
            const price = selectedType === 'physique' ? Number(selectedBook.price_p) : Number(selectedBook.price_n);
            setUnitPrice(price);
            setTotalPrice((price * quantity).toString());
        }
    };

    const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const qty = Number(e.target.value);
        setQuantity(qty);
        setTotalPrice(unitPrice ? (unitPrice * qty).toString() : '');
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const saleData = {
            sale_date: saleDate,
            paiement_type: paiementType,
            total_price: totalPrice,
            status,
            quantity,
            type_book: typeBook,
            book_id: bookId,
            user_id: existingSale.user_id,
        };

        setLoading(true);
        try {
            await updateOrder(existingSale.id, saleData);
            toast.success('Vente mise à jour avec succès !');
                onClose();
                onUpdateSuccess()
        } catch (error) {
            console.error(error);
            toast.error('Erreur lors de la mise à jour.');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black bg-opacity-50 p-4">
            {loading && <LoadingModal />}
            <ToastContainer />
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl h-[90%] overflow-y-auto p-6">
                <h2 className="text-2xl font-semibold mb-6 text-center">Mettre à Jour la Vente</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
                    {/* Date et Type de Livre */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Date de vente</label>
                            <input
                                type="date"
                                value={saleDate}
                                onChange={(e) => setSaleDate(e.target.value)}
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Type de livre</label>
                            <select
                                value={typeBook}
                                onChange={handleTypeBookChange}
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                            >
                                <option value="">Sélectionner</option>
                                <option value="physique">Physique</option>
                                <option value="numerique">Numérique</option>
                            </select>
                        </div>
                    </div>

                    {/* Livre et Quantité */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Nom du livre</label>
                            <select
                                value={bookId}
                                onChange={handleBookChange}
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                            >
                                <option value="">Sélectionner</option>
                                {books.map(book => (
                                    <option key={book.id} value={book.id}>{book.title}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Quantité</label>
                            <input
                                type="number"
                                value={quantity}
                                onChange={handleQuantityChange}
                                min={1}
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                            />
                        </div>
                    </div>

                    {/* Prix */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Prix unitaire</label>
                            <input
                                type="number"
                                value={unitPrice || ''}
                                readOnly
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-gray-100"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Prix total</label>
                            <input
                                type="number"
                                value={totalPrice || ''}
                                readOnly
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-gray-100"
                            />
                        </div>
                    </div>

                    {/* Paiement et Statut */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Type de paiement</label>
                            <select
                                value={paiementType}
                                onChange={(e) => setPaiementType(e.target.value)}
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                            >
                                <option value="">Sélectionner</option>
                                <option value="OM">Orange Money</option>
                                <option value="MOMO">Mtn Money</option>
                                <option value="paypal">Paypal</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Statut</label>
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                            >
                                <option value="">Sélectionner</option>
                                <option value="encours">Encours</option>
                                <option value="terminée">Terminée</option>
                            </select>
                        </div>
                    </div>

                    {/* Boutons */}
                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md"
                        >
                            Annuler
                        </button>
                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md"
                        >
                            Mettre à Jour
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateSaleModal;
