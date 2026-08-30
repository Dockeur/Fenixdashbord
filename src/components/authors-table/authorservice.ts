import axios from 'axios';
import { API_URL } from '../Url';

const getToken = () => {
    return localStorage.getItem('token');
};

export const createAuthor = async (authorData: FormData) => {
    const token = getToken();
    const response = await axios.post(`${API_URL}/saveauthor`, authorData, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const getAllAuthors = async () => {
    const token = getToken();
    const response = await axios.get(`${API_URL}/allauthor`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const getAuthorById = async (id: string) => {
    const token = getToken();
    const response = await axios.get(`${API_URL}/getbyauthor/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const updateAuthor = async (id: string, authorData: FormData) => {
    const token = getToken();
    const response = await axios.post(`${API_URL}/updateauthors/${id}`, authorData, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const deleteAuthor = async (id: string) => {
    const token = getToken();
    const response = await axios.delete(`${API_URL}/deleteauthor/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};
