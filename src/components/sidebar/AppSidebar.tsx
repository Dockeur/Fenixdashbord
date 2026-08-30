import { Link, useLocation, useNavigate } from 'react-router-dom';
import AppLogo from '../../assets/logo.png';
import './sidebar.css';
import DashboardIcon from '../../assets/icons_png/board.png';
import AuthorIcon from '../../assets/icons_png/hand.png';
import BookIcon from '../../assets/icons_png/book.png';
import CartIcon from '../../assets/icons_png/cart.png';
import AgendaIcon from '../../assets/icons_png/calendar.png';
import ReaderIcon from '../../assets/icons_png/person.png';
import ContentIcon from '../../assets/icons_png/content.png';
import SettingsIcon from '../../assets/icons_png/settings.png';
import { MdLogout } from "react-icons/md";
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../../features/auth/authSlice';
import { toast } from 'react-toastify';
import { RootState } from '../../app/store';

const adminLinks = [
    { id: 4, label: "Actualités", icon: ContentIcon, href: "/content" },
    { id: 5, label: "Événements", icon: AgendaIcon, href: "/agendas" },
    { id: 7, label: "Lecteurs", icon: ReaderIcon, href: "/readers" },
    { id: 8, label: "Paramètres", icon: SettingsIcon, href: "/settings" },
];

const allUserLinks = [
    { id: 1, label: "Tableau de bord", icon: DashboardIcon, href: "/board" },
    { id: 2, label: "Auteurs", icon: AuthorIcon, href: "/authors" },
    { id: 3, label: "Livres", icon: BookIcon, href: "/books" },
    { id: 6, label: "Commandes", icon: CartIcon, href: "/orders" },
];

interface ConfirmationModalProps {
    onConfirm: () => void;
    onCancel: () => void;
    load: boolean;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ onConfirm, onCancel, load }) => {
    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-2xl">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-2xl">
                    ?
                </div>
                <h3 className="text-lg font-bold text-gray-900">Déconnexion</h3>
                <p className="mt-2 text-sm text-gray-500">Voulez-vous vraiment vous déconnecter ?</p>
                <div className="mt-6 flex gap-3">
                    <button
                        className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                        onClick={onCancel}
                    >
                        Annuler
                    </button>
                    <button
                        className="flex-1 rounded-xl bg-[#FF7300] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e66800]"
                        onClick={onConfirm}
                        disabled={load}
                    >
                        {load ? "Déconnexion..." : "Oui, déconnexion"}
                    </button>
                </div>
            </div>
        </div>
    );
};

function AppSidebar() {
    const { pathname } = useLocation();
    const [showModal, setShowModal] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, user } = useSelector((state: RootState) => state.auth);
    const isAdmin = user?.role === 'admin';

    const linkItems = [...allUserLinks, ...(isAdmin ? adminLinks : [])];

    const handleLogout = async () => {
        try {
            const resultAction = await dispatch(logoutUser() as any);
            if (logoutUser.fulfilled.match(resultAction)) {
                toast.success('Déconnexion réussie !');
                navigate('/');
            } else {
                navigate('/');
            }
        } catch (error) {
            navigate('/');
        }
    };

    return (
        <nav className='sidebar-container'>
            <div className="logo">
                <img src={AppLogo} alt="logo Fenix" />
            </div>

            {user && (
                <div className="mx-4 mb-4 rounded-xl bg-[#357E96]/10 p-3">
                    <p className="text-xs font-bold text-[#357E96] truncate">{user.name}</p>
                    <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
                    <span className="mt-1 inline-block rounded-full bg-[#357E96] px-2 py-0.5 text-[9px] font-bold uppercase text-white">
                        {isAdmin ? 'Admin' : 'Utilisateur'}
                    </span>
                </div>
            )}

            <ul className="sidebar-items">
                {linkItems.map((link) => (
                    <li className="sidebar-item" key={link.id}>
                        <Link
                            to={link.href}
                            className={`sidebar-item-link ${pathname.startsWith(link.href) || (link.href === '/board' && pathname === '/') ? 'active' : ''}`}
                        >
                            <img src={link.icon} alt="" />
                            <span>{link.label}</span>
                        </Link>
                    </li>
                ))}
            </ul>

            <button className="sidebar-logout-button orangebackcolor" onClick={() => setShowModal(true)}>
                <MdLogout />
                Déconnexion
            </button>

            {showModal && (
                <ConfirmationModal
                    onConfirm={handleLogout}
                    load={loading}
                    onCancel={() => setShowModal(false)}
                />
            )}
        </nav>
    );
}

export default AppSidebar;
