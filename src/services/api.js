// Paso 1: Importar axios
import axios from 'axios';


// Paso 2: Configurar la URL base y parámetros
// Usar variable de entorno VITE_TMDB_API_KEY. Si no existe, usar la clave embebida (temporal).
const API_KEY = import.meta.env.VITE_TMDB_API_KEY || "62a3a831bc57922f157fd0fe2bb2bf76";
const BASE_URL = 'https://api.themoviedb.org/3';


// Paso 3: Crear instancia de axios con configuración
const VITE_TMDB_API_KEY=TU_API_KEYapi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'es-ES'
  }
});


// Paso 4: Exportar funciones para diferentes endpoints
export const movieAPI = {
  getPopularMovies: (page = 1) => api.get('/movie/popular', { params: { page } }),
  getPopularSeries: (page = 1) => api.get('/tv/popular', { params: { page } }),
  searchMulti: (query, page = 1) => api.get('/search/multi', { params: { query, page } }),
  getMovieDetails: (id) => api.get(`/movie/${id}`),
  getSeriesDetails: (id) => api.get(`/tv/${id}`)
};

export default api;
