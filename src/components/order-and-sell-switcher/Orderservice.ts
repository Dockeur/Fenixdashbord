import axios from 'axios';
import { Book } from './AddSaleModal';
import { API_URL } from '../Url';

export interface Order {
    id: string;
    sale_date: string;
    paiement_type: string;
    total_price: number;
    status: string;
    quantity: number;
    type_book: string;
    book_id: number;
    user_id: string;
    book: Book;
}

const getToken = () => {
    return localStorage.getItem('token');
};

export const createOrder = async (orderData: any) => {
    const token = getToken();
    const response = await axios.post(`${API_URL}/sales`, orderData, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const getOrders = async () => {
    const token = getToken();
    const response = await axios.get(`${API_URL}/sale`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const getOrderById = async (orderId: number) => {
    const token = getToken();
    const response = await axios.get(`${API_URL}/sale/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const updateOrder = async (orderId: number, orderData: any) => {
    const token = getToken();
    const response = await axios.put(`${API_URL}/sale/${orderId}`, orderData, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};

export const deleteOrder = async (orderId: string) => {
    const token = getToken();
    const response = await axios.delete(`${API_URL}/sale/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data ?? response.data;
};
