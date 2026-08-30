import React, { useEffect, useState } from 'react';
import './books-table.css';
import { FaEdit, FaEye, FaFileExcel, FaFilePdf } from 'react-icons/fa';
import { FaDeleteLeft } from 'react-icons/fa6';
import BookFormModal from './BookFormModal';
import { deleteBook, getBooks } from './bookService';
import LoadingModal from '../LoadingModal';
import { getAllAuthors } from '../authors-table/authorservice';
import BooksView from './BookView';
import ConfirmationModal from './ConfirmModal';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Updatebook from './Updatebook';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { API_URLE } from '../Url';

export interface Book {
  id: number;
  title: string;
  description: string;
  category: string;
  language: string;
  image: File | null;
  status: string;
  niveau: string;
  pub_date: string;
  price_n: string;
  price_p: string;
  user_id: string;
  author_id: string[];
}

const BooksTable: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [allAuthors, setAllAuthors] = useState([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Modal states
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const fetchBooks = async () => {
    try {
      const data = await getBooks();
      setBooks(data);
      const authorsData = await getAllAuthors();
      setAllAuthors(authorsData);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Pagination
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastBook = currentPage * itemsPerPage;
  const indexOfFirstBook = indexOfLastBook - itemsPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);

  const pageNumbers = Array.from({ length: Math.ceil(filteredBooks.length / itemsPerPage) }, (_, i) => i + 1);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  // Actions
  const handleDelete = async () => {
    if (!selectedBook) return;
    setLoading(true);
    try {
      await deleteBook(String(selectedBook.id));
      toast.success('Livre supprimé avec succès !');
      setIsConfirmOpen(false);
      fetchBooks();
    } catch (error) {
      toast.error('Erreur lors de la suppression.');
    } finally {
      setLoading(false);
    }
  };

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(currentBooks);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Livres');
    XLSX.writeFile(workbook, 'Mes_livres.xlsx');
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text('Mes Livres', 14, 16);
    autoTable(doc, {
      head: [['Titre', 'Description', 'Date publication', 'Langue', 'Prix N', 'Prix P']],
      body: currentBooks.map(book => [
        book.title,
        book.description,
        book.pub_date,
        book.language,
        book.price_n,
        book.price_p
      ]),
      headStyles: { fillColor: [0, 102, 204], textColor: [255, 255, 255] },
      alternateRowStyles: { fillColor: [240, 240, 240] },
      margin: { top: 20 },
    });
    doc.save('Mes_livres.pdf');
  };

  return (
    <div className="books-table-container">
      <ToastContainer />
      {/* Search and Filter */}
      <div className="books-search-filter flex flex-wrap justify-between items-center mb-4">
        <div className="search-bar flex items-center gap-2 mb-2">
          <input
            type="text"
            placeholder="Recherche un livre"
            className="search-input border rounded p-2"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="search-button px-3 py-2 bg-gray-300 rounded">🔍</button>
        </div>

        <div className="flex gap-3 mb-2">
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded-md"
            onClick={() => setIsAddModalOpen(true)}
          >
            Ajouter un livre
          </button>
          <button className="px-3 py-2 bg-green-500 text-white rounded-md" onClick={downloadExcel}>
            <FaFileExcel />
          </button>
          <button className="px-3 py-2 bg-red-500 text-white rounded-md" onClick={downloadPDF}>
            <FaFilePdf />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="table-container overflow-auto">
        {loading && <LoadingModal />}
        {!loading && (
          <table className="books-table w-full border-collapse">
            <thead className="bg-gray-200">
              <tr>
                <th>Nom</th>
                <th>Langue</th>
                <th>Date publication</th>
                <th>Prix N</th>
                <th>Prix P</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentBooks.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-500">Aucune donnée trouvée.</td>
                </tr>
              ) : (
                currentBooks.map(book => (
                <tr key={book.id} className="hover:bg-gray-100">
                  <td className="flex items-center gap-2 py-2">
                    <img
                      src={`${API_URLE}/images/books/${book.image}`}
                      alt={book.title}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    {book.title}
                  </td>
                  <td>{book.language}</td>
                  <td>{book.pub_date}</td>
                  <td>{book.price_n}</td>
                  <td>{book.price_p}</td>
                  <td>
                    <span className="status-badge px-2 py-1 rounded bg-blue-100 text-blue-800">{book.status}</span>
                  </td>
                  <td className="flex gap-2">
                    <button
                      className="px-2 py-1 bg-black text-white rounded"
                      onClick={() => { setSelectedBook(book); setIsViewOpen(true); }}
                    >
                      <FaEye />
                    </button>
                    <button
                      className="px-2 py-1 bg-blue-500 text-white rounded"
                      onClick={() => { setSelectedBook(book); setIsUpdateOpen(true); }}
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="px-2 py-1 bg-red-500 text-white rounded"
                      onClick={() => { setSelectedBook(book); setIsConfirmOpen(true); }}
                    >
                      <FaDeleteLeft />
                    </button>
                  </td>
                </tr>
                ))
              )}
            </tbody>
          </table>
        )}

        {/* Pagination */}
        <div className="flex justify-center gap-2 mt-4">
          {pageNumbers.map(number => (
            <button
              key={number}
              onClick={() => paginate(number)}
              className={`px-3 py-1 border rounded ${currentPage === number ? 'bg-blue-500 text-white' : ''}`}
            >
              {number}
            </button>
          ))}
        </div>
      </div>

      {/* Modals */}
      <BookFormModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} authors={allAuthors} />
      <BooksView isOpen={isViewOpen} onClose={() => setIsViewOpen(false)} book={selectedBook} />
      <Updatebook isOpen={isUpdateOpen} onClose={() => setIsUpdateOpen(false)} book={selectedBook} authors={allAuthors} onUpdateSuccess = {fetchBooks}/>
      <ConfirmationModal isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)} onConfirm={handleDelete} />
    </div>
  );
};

export default BooksTable;
