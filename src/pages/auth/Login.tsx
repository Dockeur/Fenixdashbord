import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import logo from '../../assets/logos.png';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../../features/auth/authSlice';
import { RootState } from '../../app/store';
import { Loader2 } from 'lucide-react';

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.warning('Veuillez remplir tous les champs !');
      return;
    }

    try {
      const resultAction = await dispatch(loginUser({ email, password }) as any);

      if (loginUser.fulfilled.match(resultAction)) {
        toast.success('Connexion réussie !');
        navigate('/board');
      } else if (loginUser.rejected.match(resultAction)) {
        const errorMessage =
          (resultAction.payload as string) ||
          'Identifiants invalides';
        toast.error(errorMessage);
      }
    } catch (error) {
      toast.error('Erreur système');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#f0f9ff] via-white to-[#fff7ed] font-sans">
      <div className="w-full max-w-md px-4">
        <div className="mb-8 text-center">
          <img src={logo} alt="Logo Fenix Book" className="mx-auto h-20 w-auto mb-4" />
          <h1 className="text-2xl font-black text-gray-900">Espace Administration</h1>
          <p className="mt-1 text-sm text-gray-500">Connectez-vous pour gérer votre plateforme</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8"
        >
          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="mb-5">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2" htmlFor="email">
              Adresse email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition duration-200 focus:border-[#357E96] focus:ring-2 focus:ring-[#357E96]/10"
              placeholder="admin@fenix-book.com"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2" htmlFor="password">
              Mot de passe
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-11 text-sm outline-none transition duration-200 focus:border-[#357E96] focus:ring-2 focus:ring-[#357E96]/10"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#357E96] py-3 text-sm font-bold text-white transition duration-200 hover:bg-[#1f4d5d] focus:outline-none focus:ring-2 focus:ring-[#357E96] focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Connexion en cours...
              </>
            ) : (
              'Se connecter'
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-gray-400">
          Fenix Book &copy; {new Date().getFullYear()} — Tous droits réservés
        </p>
      </div>
    </div>
  );
};

export default Login;
