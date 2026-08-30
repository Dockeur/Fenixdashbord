import axios, { AxiosError } from 'axios';
import { API_URL } from '../Url';

export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    gender: string;
    role: string;
    is_authorized_author?: boolean;
}

const getToken = () => {
    return localStorage.getItem('token');
};

export const createUser = async (userData: User): Promise<User> => {
    const token = getToken();
    try {
        const response = await axios.post(`${API_URL}/register`, userData, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data.data ?? response.data;
    } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || 'Erreur lors de la création';
    }
};

export const getUsers = async (): Promise<User[]> => {
    const token = getToken();
    try {
        const response = await axios.get(`${API_URL}/allusers`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data.data ?? response.data;
    } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || 'Erreur lors de la récupération';
    }
};

export const getUserById = async (userId: string): Promise<User> => {
    const token = getToken();
    try {
        const response = await axios.get(`${API_URL}/allusers/${userId}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data.data ?? response.data;
    } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || 'Erreur lors de la récupération';
    }
};

export const updateUser = async (userId: string, userData: Partial<User>): Promise<User> => {
    const token = getToken();
    try {
        const response = await axios.put(`${API_URL}/updateuser/${userId}`, userData, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data.data ?? response.data;
    } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || 'Erreur lors de la mise à jour';
    }
};

export const deleteUser = async (userId: string): Promise<void> => {
    const token = getToken();
    try {
        await axios.delete(`${API_URL}/deleteuser/${userId}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
    } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || 'Erreur lors de la suppression';
    }
};
