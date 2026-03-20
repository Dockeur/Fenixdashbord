import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../app/store';
// import { RootState } from './app/store'; // Ajustez le chemin selon votre structure

export default function PrivateRoute() {
  // Typage explicite de l'état
  const token = useSelector((state: RootState) => state.auth.token);

  return token ? <Outlet /> : <Navigate to="/" />;
}