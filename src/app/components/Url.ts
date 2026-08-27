const envApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
const envApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export const API_URL = envApiUrl;
export const API_URLE = envApiBaseUrl;

export const getImageUrl = (collection: 'books' | 'authors', filename?: string) => {
  if (!filename) {
    return '/placeholder-book.jpg';
  }

  const baseUrl = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000').replace(/\/$/, '');
  return `${baseUrl}/images/${collection}/${encodeURIComponent(filename)}`;
};