import React, { useEffect, useState } from 'react';
import { FaEdit, FaUser } from 'react-icons/fa';
import { FaDeleteLeft } from 'react-icons/fa6';
import UserSave from './UserSave';
import { deleteUser, getUsers, User } from './userservice';
import LoadingModal from '../LoadingModal';
import Userupdate from './Userupdate';
import { toast, ToastContainer } from 'react-toastify';
import ConfirmationModal from '../books-table/ConfirmModal';

const UserTable: React.FC = () => {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [modalIsOpens, setModalIsOpens] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User[]>([]);
  const [users, setUsers] = useState<User>();
  const [selectuser, setSelectuser] = useState<User>();
  const [parsedUser, setParsedUser] = useState<User | null>(null);

  const update = (user: User) => {
    setModalIsOpens(true);
    setUsers(user);
  };

  const getauthors = async () => {
    setLoading(true);
    try {
      const datas = await getUsers();
      setUser(datas);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getauthors();
    const localUser = localStorage.getItem('user');
    if (localUser) setParsedUser(JSON.parse(localUser));
  }, []);

  const change = (user: User) => {
    setSelectuser(user);
    setIsConfirmModalOpen(true);
  };

  const handleDelete = async () => {
    if (!selectuser) return;
    setLoading(true);
    try {
      await deleteUser(selectuser.id.toString());
      toast.success('Utilisateur supprimé avec succès !');
      setIsConfirmModalOpen(false);
      setUser((prev) => prev.filter((u) => u.id !== selectuser.id));
    } catch (error) {
      toast.error("Une erreur s'est produite lors de la suppression.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-5 md:p-10 flex flex-col gap-8">
      <ToastContainer />
      {/* Infos personnel */}
      <div className="w-full bg-white p-5 md:p-10 flex flex-col gap-5 rounded-md shadow-sm">
        <p className="text-lg md:text-xl font-bold">Information personnel</p>
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
          <div className="flex flex-row gap-5 items-center">
            <div className="w-[80px] md:w-[120px] h-[80px] md:h-[120px] bg-gray-100 rounded-full flex items-center justify-center">
              <FaUser size={30} />
            </div>
            <div className="text-sm md:text-base">
              <p>{parsedUser?.name}</p>
              <p>{parsedUser?.email}</p>
              <p>{parsedUser?.gender}</p>
              <p className="font-bold">{parsedUser?.role}</p>
            </div>
          </div>
          <button
            className="font-bold orangebackcolor text-white p-2 md:p-3 rounded-md w-[140px] h-[40px] md:w-[160px] md:h-[44px] text-sm md:text-base"
            onClick={() => setModalIsOpen(true)}
          >
            Ajouter un admin
          </button>
        </div>
      </div>

      {/* Utilisateurs */}
      <div className="w-full bg-white p-5 md:p-10 flex flex-col gap-5 rounded-md shadow-sm overflow-x-auto">
        <p className="font-bold text-lg md:text-xl">Utilisateurs</p>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border border-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left">Nom</th>
                <th className="px-3 py-2 text-left">Email</th>
                <th className="px-3 py-2 text-left">Role</th>
                <th className="px-3 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4}>
                    <LoadingModal />
                  </td>
                </tr>
              ) : user.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-gray-500">Aucune donnée trouvée.</td>
                </tr>
              ) : (
                user.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="px-3 py-2">{item.name}</td>
                    <td className="px-3 py-2">{item.email}</td>
                    <td className="px-3 py-2">{item.role}</td>
                    <td className="px-3 py-2 flex gap-2">
                      <button
                        className="text-white py-1 px-2 rounded-md bg-green-500"
                        onClick={() => change(item)}
                      >
                        <FaDeleteLeft />
                      </button>
                      <button
                        className="text-white py-1 px-2 rounded-md bg-blue-500"
                        onClick={() => update(item)}
                      >
                        <FaEdit />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <UserSave isOpen={modalIsOpen} onClose={() => setModalIsOpen(false)} />
        <Userupdate
          isOpen={modalIsOpens}
          onClose={() => setModalIsOpens(false)}
          user={users}
        />
        <ConfirmationModal
          isOpen={isConfirmModalOpen}
          onClose={() => setIsConfirmModalOpen(false)}
          onConfirm={handleDelete}
        />
      </div>
    </div>
  );
};

export default UserTable;
