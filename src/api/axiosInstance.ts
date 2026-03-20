import axios from 'axios';

// L'URL de base de votre API Laravel
const  API_BASE_URL = 'https://backend.fenix-book.com/api';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    // Si vous utilisez Laravel Sanctum ou Passport, vous ajouterez le token ici.
    // Par exemple: Authorization: `Bearer ${localStorage.getItem('token')}`
  },
  // Permet d'envoyer les cookies (nécessaire pour Sanctum si vous utilisez des sessions)
  // withCredentials: true, 
});

export default axiosInstance;   

