import axios from 'axios';
import { API_URL } from '../Url';

const getToken = () => {
    return localStorage.getItem('token');
};

export const getNews = async () => {
    const token = getToken();
    const response = await axios.get(`${API_URL}/getnews`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const saveNews = async (newsData: any) => {
    const token = getToken();
    const response = await axios.post(`${API_URL}/savenews`, newsData, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const getByNewsId = async (id: string) => {
    const token = getToken();
    const response = await axios.get(`${API_URL}/getbynews/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const updateNews = async (id: string, newsData: FormData) => {
    const token = getToken();
    const response = await axios.post(`${API_URL}/updatenews/${id}`, newsData, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const deleteNews = async (id: string) => {
    const token = getToken();
    const response = await axios.delete(`${API_URL}/deletenews/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};
