import axios from 'axios';
import { API_URL } from '../Url';

// URL de base de l'API


// Fonction pour obtenir le token depuis localStorage
const getToken = () => {
    return localStorage.getItem('token'); // Assurez-vous que le token est bien stocké dans localStorage
};

// Service pour créer un nouvel auteur
export const createAuthor = async (authorData:FormData) => {
    const token = getToken();
     
    const response = await axios.post(`${API_URL}/saveauthor`, authorData, {
        headers: {
            Authorization: `Bearer ${token}`,
            // 'Content-Type': 'application/json',
        },
    });
    return response.data;
};



// Service pour obtenir tous les auteurs
export const getAllAuthors = async () => {
    const token = getToken();
    const response = await axios.get(`${API_URL}/allauthor`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};




// Service pour obtenir un auteur par son ID
export const getAuthorById = async (id: string) => {
    const token = getToken();
    const response = await axios.get(`${API_URL}/getbyauthor/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};


// Service pour mettre à jour un auteur

export const updateAuthor = async (id: string, authorData: FormData) => {
    const token = getToken();
    const response = await axios.post(`${API_URL}/updateauthors/${id}`, authorData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};



// Service pour supprimer un auteur
export const deleteAuthor = async (id: string) => {
    const token = getToken();
    const response = await axios.delete(`${API_URL}/deleteauthor/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};