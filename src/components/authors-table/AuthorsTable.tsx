import React, { useEffect, useState } from 'react';
import './authors-table.css';
import { FaDeleteLeft } from 'react-icons/fa6';
import { FaEdit, FaEye, FaFileExcel, FaFilePdf } from 'react-icons/fa';
import { deleteAuthor, getAllAuthors, getAuthorById } from './authorservice';
import AuthorsView from './AuthorsView';
import LoadingModal from '../LoadingModal';
import AuthorFormModal from './AuthorFormModal';
import Authorsupdate from './Authorsupdate';
import ConfirmationModal from '../books-table/ConfirmModal';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Author } from '../books-table/bookService';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { API_URLE } from '../Url';

const AuthorsTable: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalUpdate, setIsModalUpdate] = useState(false);
  const [isModalView, setIsModalView] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  const [selectedAuthor, setSelectedAuthor] = useState<Author | null>(null);
  const [allAuthors, setAllAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const getauthors = async () => {
    setLoading(true);
    try {
      const datas = await getAllAuthors();
      setAllAuthors(datas);
    } catch (error) {
      toast.error("Erreur lors du chargement des auteurs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getauthors();
  }, []);

  // === Actions ===
  const handleView = async (id: number) => {
    setLoading(true);
    try {
      const author = await getAuthorById(id.toString());
      setSelectedAuthor(author);
      setIsModalView(true);
    } catch {
      toast.error("Impossible de charger cet auteur.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = (author: Author) => {
    setSelectedAuthor(author);
    setIsModalUpdate(true);
  };

  const handleDeleteConfirm = (author: Author) => {
    setSelectedAuthor(author);
    setIsConfirmModalOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedAuthor) return;
    setLoading(true);
    try {
      await deleteAuthor(selectedAuthor.id.toString());
      toast.success('Auteur supprimé avec succès !');
      setIsConfirmModalOpen(false);
      await getauthors(); // on recharge la liste
    } catch {
      toast.error("Erreur lors de la suppression.");
    } finally {
      setLoading(false);
    }
  };

  // === Pagination & Recherche ===
  const filteredAuthors = allAuthors.filter((author) =>
    author.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const indexOfLast = currentPage * itemsPerPage;
  const currentAuthors = filteredAuthors.slice(indexOfLast - itemsPerPage, indexOfLast);
  const totalPages = Math.ceil(filteredAuthors.length / itemsPerPage);

  // === Export Excel & PDF ===
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(allAuthors);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Auteurs');
    XLSX.writeFile(workbook, `Auteurs.xlsx`);
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text('Liste des Auteurs', 14, 16);
    autoTable(doc, {
      head: [['Nom', 'Email', 'Sexe', 'Pays']],
      body: allAuthors.map((a) => [a.name, a.email, a.gender, a.country]),
      margin: { top: 25 },
    });
    doc.save('Auteurs.pdf');
  };

  // === Rendu ===
  return (
    <div>
      <ToastContainer />
      <div className="authors-table-container">
        <div className="authors-search-filter">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Recherche un auteur"
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="search-button">🔍</button>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-3 bg-blue-500 text-white rounded-md" onClick={() => setIsModalOpen(true)}>
              Ajouter un Auteur
            </button>
            <div className="flex flex-row gap-3">
              <button className="filter-button" onClick={downloadExcel}>
                <FaFileExcel />
              </button>
              <button className="filter-button" onClick={downloadPDF}>
                <FaFilePdf />
              </button>
            </div>
          </div>
        </div>

        <div className="table-container">
          {loading && <LoadingModal />}
          <table className="authors-table">
            <thead>
              <tr>
                <th>N°</th>
                <th>Profil</th>
                <th>Nom</th>
                <th>Email</th>
                <th>Pays</th>
                <th>Sexe</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentAuthors.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-500">Aucune donnée trouvée.</td>
                </tr>
              ) : (
              currentAuthors.map((author) => (
                <tr key={author.id}>
                  <td>{author.id}</td>
                  <td>
                    <img
                      src={`${API_URLE}/images/authors/${author.imageauthor}`}
                      alt="Profil"
                      className="w-10 h-10 object-cover rounded-full"
                    />
                  </td>
                  <td>{author.name}</td>
                  <td>{author.email}</td>
                  <td>{author.country}</td>
                  <td>{author.gender}</td>
                  <td className="flex gap-3">
                    <button className="text-white py-2 px-3 rounded-md bg-green-500" onClick={() => handleDeleteConfirm(author)}>
                      <FaDeleteLeft />
                    </button>
                    <button className="text-white py-2 px-3 rounded-md bg-blue-500" onClick={() => handleUpdate(author)}>
                      <FaEdit />
                    </button>
                    <button className="text-white py-2 px-3 rounded-md bg-black" onClick={() => handleView(author.id)}>
                      <FaEye />
                    </button>
                  </td>
                </tr>
              ))
              )}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="pagination">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`pagination-button ${currentPage === i + 1 ? 'active' : ''}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* === Modals Centralisés === */}
      <AuthorFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <Authorsupdate
        isOpent={isModalUpdate}
        onCloser={() => setIsModalUpdate(false)}
        authors={selectedAuthor}
         refreshAuthors={getauthors}
      />
      <AuthorsView isOpen={isModalView} onClose={() => setIsModalView(false)} author={selectedAuthor} />
      <ConfirmationModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default AuthorsTable;
