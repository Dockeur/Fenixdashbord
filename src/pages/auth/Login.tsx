import React, { useState } from 'react';
import { FaEye } from 'react-icons/fa'; // Icône pour la visibilité du mot de passe
import logo from '../../assets/logos.png'; // En supposant que le chemin du logo est correct
import { useNavigate } from 'react-router-dom'; // Pour la navigation après la connexion
import { ToastContainer, toast } from 'react-toastify'; // Pour afficher les notifications
import 'react-toastify/dist/ReactToastify.css'; // CSS de Toastify
import { useDispatch, useSelector } from 'react-redux'; // Hooks Redux
import { loginUser } from '../../features/auth/authSlice'; // Importer le thunk asynchrone loginUser

// Définir le type pour l'état Redux, spécifiquement pour la tranche d'authentification
interface RootState {
  auth: {
    loading: boolean;
    error: string | null;
  };
}

const Login: React.FC = () => {
  // État pour le basculement de la visibilité du mot de passe
  const [visible, setVisible] = useState(false); // État initial modifié à false pour le mot de passe masqué
  // État pour le champ de saisie de l'e-mail
  const [email, setEmail] = useState('');
  // État pour le champ de saisie du mot de passe
  const [password, setPassword] = useState('');

  // Obtenir la fonction dispatch de Redux
  const dispatch = useDispatch();
  // Sélectionner les états de chargement et d'erreur du store Redux
  const { loading, error } = useSelector((state: RootState) => state.auth);
  // Obtenir la fonction navigate de react-router-dom
  const navigate = useNavigate();

  /**
   * Gère la soumission du formulaire de connexion.
   * Empêche la soumission par défaut du formulaire, valide les entrées et déclenche le thunk loginUser.
   * Affiche des toasts de succès ou d'erreur en fonction du résultat de la tentative de connexion.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Empêcher la soumission par défaut du formulaire

    // Validation des entrées
    if (!email || !password) {
      toast.warning('Veuillez remplir tous les champs !');
      return;
    }

    try {
      // Déclencher le thunk asynchrone loginUser et attendre son résultat
      const resultAction = await dispatch(loginUser({ email, password }) as any); // Assertion de type pour le résultat du dispatch

      // Vérifier si la connexion a réussi (fulfilled)
      if (loginUser.fulfilled.match(resultAction)) {
        toast.success('Connexion réussie !');
        const token = localStorage.getItem("token")
        console.log(token);
        navigate('/board'); // Naviguer vers la page des auteurs en cas de succès
      }
      // Vérifier si la connexion a été rejetée
      else if (loginUser.rejected.match(resultAction)) {
        // Extraire le message d'erreur du payload, ou fournir un message par défaut
        const errorMessage =
          (resultAction.payload as any)?.message ||
          'Erreur lors de la connexion, identifiants invalides';
        toast.error(errorMessage);
      }
      // Gérer les types d'action inattendus
      else {
        toast.error('Erreur inconnue (structure inattendue)');
      }
    } catch (error) {
      // Attraper les erreurs inattendues lors du dispatch ou de la gestion de la promesse
      console.error('Erreur inattendue :', error);
      toast.error('Erreur système inconnue');
    }
  };

  

  return (
    <div className="flex flex-col gap-3 items-center justify-center min-h-screen bg-gray-100 font-inter">
      {/* ToastContainer pour afficher les notifications */}
      <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />

      {/* Affichage du logo */}
      <div>
        <img src={logo} alt="Logo" className="max-w-[150px] h-auto rounded-lg" />
      </div>

      {/* Formulaire de connexion */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-lg p-8 w-11/12 md:w-1/4 flex flex-col gap-4"
      >
        {/* Afficher le message d'erreur général si présent */}
        {error && <p className="text-red-500 text-center mb-2">{error}</p>}

        {/* Champ de saisie de l'e-mail */}
        <div className="mb-2">
          <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="email">
            E-mail
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-lg w-full p-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
            required
            aria-label="Adresse e-mail"
          />
        </div>

        {/* Champ de saisie du mot de passe avec basculement de visibilité */}
        <div className="mb-4 relative">
          <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="password">
            Mot de passe
          </label>
          <input
            type={visible ? 'text' : 'password'}
            id="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 rounded-lg w-full p-2.5 pr-10 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
            placeholder="*****"
            required
            aria-label="Mot de passe"
          />
          {/* Icône d'œil pour basculer la visibilité du mot de passe */}
          <FaEye
            className="absolute right-3 top-[50px] transform -translate-y-1/2 text-gray-500 cursor-pointer text-lg hover:text-gray-700 transition duration-200"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
          />
        </div>

        {/* Bouton de soumission */}
        <button
          type="submit"
          disabled={loading} // Désactiver le bouton pendant le chargement
          className="bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-blue-700 transition duration-200 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Chargement...' : 'Se connecter'}
        </button>
      </form>
    </div>
  );
};

export default Login;
