import axios from 'axios';
import { API_URL } from '../Url';

export interface Book {
    id: number;
    title: string;
    description: string;
    category: string;
    language: string;
    image: File | null;
    status: string;
    niveau: string;
    pub_date: string;
    price_n: string;
    price_p: string;
    user_id: string;
    author_id: string[];
}

export interface Author {
    id: number;
    name: string;
    gender: string;
    country: string;
    imageauthor: File | null;
    description: string;
    date_nais: string;
    email: string;
    books: Book[];
}

const getToken = () => {
    return localStorage.getItem('token');
};

export const createBook = async (bookData: FormData) => {
    const token = getToken();
    const response = await axios.post(`${API_URL}/savebook`, bookData, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const getBooks = async () => {
    const token = getToken();
    const response = await axios.get(`${API_URL}/getbook`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const getBookById = async (id: string) => {
    const token = getToken();
    const response = await axios.get(`${API_URL}/getbybook/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const updateBook = async (id: string, bookData: FormData) => {
    const token = getToken();
    const response = await axios.post(`${API_URL}/updatebook/${id}`, bookData, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const deleteBook = async (id: string) => {
    const token = getToken();
    const response = await axios.delete(`${API_URL}/deletebook/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};
