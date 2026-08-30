import { useEffect, useState } from 'react';
import axios from 'axios';
import './dashboard-manager.css';
import { API_URL } from '../../components/Url';
import Main from '../main/Main';

interface DashboardData {
  authors_count: number;
  books_count: number;
  news_count: number;
  event_count: number;
}

function DashboardManager() {
  const [data, setData] = useState<DashboardData>({
    authors_count: 0,
    books_count: 0,
    news_count: 0,
    event_count: 0,
  });
  const [loading, setLoading] = useState(true);

  const getDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/count`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const stats = response.data.data ?? response.data;
      setData({
        authors_count: stats?.authors_count ?? 0,
        books_count: stats?.books_count ?? 0,
        news_count: stats?.news_count ?? 0,
        event_count: stats?.event_count ?? 0,
      });
    } catch (error) {
      console.error('Erreur dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDashboardData();
  }, []);

  const stats = [
    { label: "Nombre d'auteurs", value: data.authors_count, color: 'bg-[#357E96]' },
    { label: 'Nombre de livres', value: data.books_count, color: 'bg-[#FF7B00]' },
    { label: "Nombre d'actualités", value: data.news_count, color: 'bg-[#F2D873]' },
    { label: "Nombre d'événements", value: data.event_count, color: 'bg-[#2E7D8A]' },
  ];

  return (
    <Main>
      <div className='dasboard-manager-container p-8 lg:p-10'>
        <div className='w-full max-w-7xl'>
          <div className='mb-8'>
            <p className='text-xs font-semibold uppercase tracking-[0.26em] text-[#357E96]'>Vue d'ensemble</p>
            <h1 className='mt-3 text-3xl font-black text-slate-800'>Tableau de bord Fenix</h1>
          </div>

          {loading ? (
            <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-4'>
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className='card-surface rounded-[22px] p-5 animate-pulse'>
                  <div className='h-4 w-24 bg-slate-200 rounded mb-4' />
                  <div className='h-8 w-16 bg-slate-200 rounded' />
                </div>
              ))}
            </div>
          ) : (
            <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-4'>
              {stats.map((stat) => (
                <div key={stat.label} className='card-surface rounded-[22px] p-5'>
                  <div className='flex items-start justify-between gap-4'>
                    <div>
                      <p className='text-sm font-medium text-slate-500'>{stat.label}</p>
                      <p className='mt-4 text-3xl font-black text-slate-800'>{stat.value}</p>
                    </div>
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-bold text-white ${stat.color}`}>
                      {stat.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Main>
  );
}

export default DashboardManager;
