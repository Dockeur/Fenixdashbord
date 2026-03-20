  import { Navigate, Outlet } from 'react-router-dom';
  import { useSelector } from 'react-redux';
  import { RootState } from './app/store';

  export default function PrivateRoute() {
    const token = useSelector((state: RootState) => state.auth.token);

    return token ? <Outlet /> : <Navigate to="/" />;
  }

