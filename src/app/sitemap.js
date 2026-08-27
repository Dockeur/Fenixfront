// app/sitemap.js

// ATTENTION : Si fetchBooks est un thunk Redux, il ne fonctionnera pas 
// directement ici car nous sommes côté serveur hors du provider. 
// Assurez-vous d'importer des fonctions fetch pures (Axios ou Fetch) 
// ou de gérer le retour correctement.

import { fetchBooks } from "../../src/store/features/book/bookSlice"
import { fetchAuthors } from "../../src/store/features/author/authorSlice"

export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  // Initialisation sécurisée des tableaux
  let bookUrls = []
  let authorUrls = []

  try {
    // 1. Récupérer les livres avec sécurité .map
    const booksResponse = await fetchBooks()
    // Si c'est un thunk Redux, les données sont souvent dans booksResponse.payload
    const booksData = Array.isArray(booksResponse) ? booksResponse : (booksResponse.payload || [])
    
    bookUrls = booksData.map((book) => ({
      url: `${siteUrl}/books/${book.id}`,
      lastModified: book.updatedAt || new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    }))
  } catch (e) {
    console.error("Erreur sitemap livres:", e)
  }

  try {
    // 2. Récupérer les auteurs avec sécurité .map
    const authorsResponse = await fetchAuthors()
    const authorsData = Array.isArray(authorsResponse) ? authorsResponse : (authorsResponse.payload || [])
    
    authorUrls = authorsData.map((author) => ({
      url: `${siteUrl}/authors/${author.id}`,
      lastModified: author.updatedAt || new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    }))
  } catch (e) {
    console.error("Erreur sitemap auteurs:", e)
  }

  // 3. Construction du sitemap final
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${siteUrl}/books`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    ...bookUrls,
    {
      url: `${siteUrl}/authors`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...authorUrls,
    {
      url: `${siteUrl}/news`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${siteUrl}/association`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]
}