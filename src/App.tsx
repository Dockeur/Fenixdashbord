import './App.css'
import './index.css';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardManager from './pages/dashboard/DashboardManager';
import Login from './pages/auth/Login';
import Settings from './pages/settings/Settings';
import Analytics from './pages/analytics/Analytics';
import ContentManager from './pages/contentManager/ContentManager';
import ReaderManager from './pages/readerManager/ReaderManager';
import AgendaManager from './pages/agendaManager/AgendaManager';
import OrderManager from './pages/orderManager/OrderManager';
import BookManager from './pages/bookManager/BookManager';
import AuthorManager from './pages/authorManager/AuthorManager';
import PrivateRoute from './PrivateRoute';
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />

          {/* Routes accessibles à tous les utilisateurs authentifiés */}
          <Route element={<PrivateRoute />}>
            <Route path="board" element={<DashboardManager />} />
            <Route path="books" element={<BookManager />} />
            <Route path="orders" element={<OrderManager />} />
            <Route path="authors" element={<AuthorManager />} />
          </Route>

          {/* Routes réservées aux administrateurs */}
          <Route element={<PrivateRoute requiredRole="admin" />}>
            <Route path="content" element={<ContentManager />} />
            <Route path="agendas" element={<AgendaManager />} />
            <Route path="readers" element={<ReaderManager />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App
