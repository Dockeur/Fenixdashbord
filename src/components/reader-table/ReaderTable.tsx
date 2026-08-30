import { useEffect, useState } from "react";
import ReaderModal from "./ReaderModal";
import { FaDeleteLeft } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import LoadingModal from "../LoadingModal";
import Readerview from "./Readerview";
import { toast, ToastContainer } from "react-toastify";
import ConfirmationModal from "../books-table/ConfirmModal";
import { API_URL } from "../Url";

export interface Readers {
    id: string;
    name: string;
    email: string;
    phone: string;
}

const ReaderTable = () => {
    const [showModal, setShowModal] = useState<boolean>(false);
    const [showModals, setShowModals] = useState<boolean>(false);
    const handleClose = () => setShowModal(false);
    const handleShow = () => setShowModal(true);
    const handleCloses = () => setShowModals(false);

    const [reader, setReader] = useState<Readers[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [readers, setReaderes] = useState<Readers>();
    const [readerdel, setReaderdel] = useState<Readers>();
    const [showModalts, setShowModalts] = useState<boolean>(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const itemsPerPage = 5;

    const getToken = () => localStorage.getItem('token');

    const fetchReaders = async () => {
        try {
            const token = getToken();
            const response = await fetch(`${API_URL}/readers`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            const json = await response.json();
            setReader(json.data ?? json);
        } catch (error) {
            console.error('Erreur chargement lecteurs:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReaders();
    }, []);

    const handleShows = (readere: Readers) => {
        setShowModals(true);
        setReaderes(readere);
    };

    const handleDeletes = (readere: Readers) => {
        setShowModalts(true);
        setReaderdel(readere);
    };

    const handleDelete = async () => {
        if (!readerdel) return;
        setLoading(true);
        try {
            const token = getToken();
            await fetch(`${API_URL}/readers/${readerdel.id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success('Lecteur supprimé avec succès !');
            setShowModalts(false);
            fetchReaders();
        } catch (error) {
            toast.error('Erreur lors de la suppression.');
        } finally {
            setLoading(false);
        }
    };

    const filteredAuthors = reader.filter(author =>
        author.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const indexOfLast = currentPage * itemsPerPage;
    const currentBooks = filteredAuthors.slice(indexOfLast - itemsPerPage, indexOfLast);
    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);
    const pageNumbers = [];
    for (let i = 1; i <= Math.ceil(filteredAuthors.length / itemsPerPage); i++) {
        pageNumbers.push(i);
    }

    return (
        <div className="books-table-container">
            <ReaderModal showModal={showModal} handleClose={handleClose} />
            <Readerview showModal={showModals} handleClose={handleCloses} reader={readers} />
            <ConfirmationModal isOpen={showModalts} onClose={() => setShowModalts(false)} onConfirm={handleDelete} />
            <ToastContainer />

            <div className="books-search-filter">
                <div className="search-bar">
                    <input
                        type="text"
                        placeholder="Recherche d'un lecteur"
                        className="search-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className='flex gap-3'>
                    <button className="px-4 py-2 graybackcolor rounded-md text-white" onClick={handleShow}>Ajouter un lecteur</button>
                </div>
            </div>

            <div className="table-container">
                <table className="books-table">
                    <thead>
                        <tr>
                            <th>Email</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    {loading && <LoadingModal />}
                    {!loading && reader && (
                        <tbody>
                            {currentBooks.length === 0 ? (
                                <tr>
                                    <td colSpan={2} className="text-center py-8 text-gray-500">Aucune donnée trouvée.</td>
                                </tr>
                            ) : (
                            currentBooks.map((book) => (
                                <tr key={book.id}>
                                    <td>{book.email}</td>
                                    <td className='flex gap-2'>
                                        <button className="text-white py-2 px-3 rounded-md bg-green-500" onClick={() => handleDeletes(book)}><FaDeleteLeft /></button>
                                        <button className="text-white py-2 px-3 rounded-md bg-blue-500" onClick={() => handleShows(book)}><FaEdit /></button>
                                    </td>
                                </tr>
                            ))
                            )}
                        </tbody>
                    )}
                </table>

                <div className="pagination">
                    {pageNumbers.map(number => (
                        <button key={number} onClick={() => paginate(number)} className={`pagination-button ${currentPage === number ? 'active' : ''}`}>
                            {number}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ReaderTable;
