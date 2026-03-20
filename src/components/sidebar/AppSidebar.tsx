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
// import ReportIcon from '../../assets/icons_png/report.png';
import SettingsIcon from '../../assets/icons_png/settings.png';
import { MdLogout } from "react-icons/md";
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../../features/auth/authSlice';
import { toast } from 'react-toastify';
import { RootState } from '../../app/store';



const linkItems = [
    {
        id: 1,
        label: "Tableau de bord",
        icon: DashboardIcon,
        currentRoute: false,
        href: "/board"
    },
    {
        id: 2,
        label: "Gestion des auteurs",
        icon: AuthorIcon ,
        currentRoute: false,
        href: "/authors"
    },
    {
        id: 3,
        label: "Gestion des livres",
        icon: BookIcon,
        currentRoute: false,
        href: "/books"
    },
 
 
    {
        id: 4,
        label: "Gestion des actualites",
        icon: ContentIcon,
        currentRoute: false,
        href: "/content"
    },

    {
        id: 5,
        label: "Gestion des evennements",
        icon: AgendaIcon,
        currentRoute: false,
        href: "/agendas"
    },

    {
        id: 6,
        label: "Gestion des commandes/ventes",
        icon: CartIcon,
        currentRoute: false,
        href: "/orders"
    },
 
    {
        id: 7,
        label: "Gestion des lecteurs",
        icon: ReaderIcon,
        currentRoute: false,
        href: "/readers"
    },
    // {
    //     id: 8,
    //     label: "Reports et analytiques",
    //     icon: ReportIcon,
    //     currentRoute: false,
    //     href: "analytics"
    // },
    {
        id: 8,
        label: "Parametres",
        icon: SettingsIcon,
        currentRoute: false,
        href: "/settings"
    },
    
]



interface ConfirmationModalProps {
    onConfirm: () => void;
    onCancel: () => void;
    load:boolean;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ onConfirm, onCancel, load }) => {
    return (
        <div style={modalOverlayStyle}>
            <div style={modalStyle} className='flex flex-col gap-10'>
                <h2>Voulez-vous vraiment vous déconnecter ?</h2>
                <div className='flex gap-5 justify-center'>
                    <button className='px-3 py-2 rounded-md graybackcolor text-white' onClick={onConfirm}>{load? "Deconnexion encours ...":"Oui"}</button>
                    <button className='px-3 py-2 rounded-md yellowbackcolor text-white' onClick={onCancel}>Non</button>
                </div>
            </div>
        </div>
    );
};

// Styles pour le modal
const modalOverlayStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
};

const modalStyle: React.CSSProperties = {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    textAlign: 'center',
};



function AppSidebar() {
    const {pathname} = useLocation();
    const [showModal, setShowModal] = useState(false);
   





const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state: RootState) => state.auth); // Accéder à l'état de chargement


  const handleLogout = async () => {
   
    try {
      // Dispatcher le thunk de déconnexion
      const resultAction = await dispatch(logoutUser() as any); // Utiliser 'as any' si le typage exact est complexe

      // Vérifier si la déconnexion a réussi
      if (logoutUser.fulfilled.match(resultAction)) {
        toast.success('Déconnexion réussie !');

        
        
        navigate('/'); // Rediriger vers la page de connexion après déconnexion
      } else if (logoutUser.rejected.match(resultAction)) {
        // Gérer les erreurs de déconnexion (par exemple, si l'appel API a échoué)
        const errorMessage = (resultAction.payload as string) || 'Erreur lors de la déconnexion';
        toast.error(errorMessage);
        // Même en cas d'erreur API, nous redirigeons généralement car le local storage est nettoyé
        navigate('/');
      }
    } catch (error) {
      console.error('Erreur inattendue lors de la déconnexion:', error);
      toast.error('Erreur système lors de la déconnexion.');
      navigate('/'); // Rediriger même en cas d'erreur inattendue
    }

  };

  
  return (
    <nav className='sidebar-container'>
        <div className="logo">
            <img src={AppLogo} alt="logo finex" />
        </div>
        <ul className="sidebar-items">
            {
                linkItems.map((link) => (
                    <li className="sidebar-item" key={link.id}>
                        <Link to={link.href} className={`sidebar-item-link ${pathname.startsWith(link.href) || (link.href === 'board' && pathname === '/') ? 'active' : ''}`}>
                        <img src={link.icon} alt="" />
                        <span>{link.label}</span>
                        </Link>
                    </li>
                ))
            }
           
          
        </ul>
        <button className="sidebar-logout-button orangebackcolor" onClick={() => setShowModal(true)} >
        <MdLogout />
            Deconnexion
        </button>
        {showModal && (
                <ConfirmationModal
                    onConfirm={handleLogout}
                    load={loading}
                    onCancel={() => setShowModal(false)} // Ferme le modal sans déconnexion
                />
            )}
    </nav>
  )
}

export default AppSidebar