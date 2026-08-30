import axios from 'axios';
import { API_URL } from '../Url';

export interface NewsData {
    id: string;
    name: string;
    description: string;
    eventdate: string;
    enddate: string;
    image: File | null;
    type: string;
    frome: string;
    user_id: string;
    author_id: string;
}

const getToken = () => {
    return localStorage.getItem('token');
};

export const getNews = async () => {
    const token = getToken();
    const response = await axios.get(`${API_URL}/getevent`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const saveNews = async (newsData: any) => {
    const token = getToken();
    const response = await axios.post(`${API_URL}/saveevent`, newsData, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const getByNewsId = async (id: string) => {
    const token = getToken();
    const response = await axios.get(`${API_URL}/getbyevent/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const updateNews = async (id: string, data: FormData) => {
    const token = getToken();
    const response = await axios.post(`${API_URL}/updateevent/${id}`, data, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const deleteNews = async (id: string) => {
    const token = getToken();
    const response = await axios.delete(`${API_URL}/deleteevent/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};
