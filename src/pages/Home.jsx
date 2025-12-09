import React, { useEffect, useState } from 'react';
import { movieAPI } from '../services/api';
import MovieCard from '../components/MovieCard';
import { useLocalStorage } from '../hooks/useLocalStorage';
import './Home.css';

const Home = () => {
	const [movies, setMovies] = useState([]);
	const [loading, setLoading] = useState(true);
	const [userData, setUserData] = useLocalStorage('userData', {});

	useEffect(() => {
		const fetchData = async () => {
			try {
				const res = await movieAPI.getPopularMovies();
				const results = res.data?.results || [];
				// Mezclar con datos de usuario si existen
				const moviesWithUser = results.map(m => ({ ...m, ...(userData[m.id] || {}) }));
				setMovies(moviesWithUser);
			} catch (error) {
				console.error('Error fetching popular movies', error);
			} finally {
				setLoading(false);
			}
		};

		fetchData();
	}, [userData]);

	const handleLike = (id) => {
		const current = userData[id] || {};
		setUserData(prev => ({
			...prev,
			[id]: {
				...prev[id],
				liked: !current.liked,
				likes: (current.likes || 0) + (current.liked ? -1 : 1)
			}
		}));
		setMovies(prev => prev.map(m => m.id === id ? { ...m, liked: !(m.liked), likes: (m.likes || 0) + (m.liked ? -1 : 1) } : m));
	};

	if (loading) return <div className="loading">Cargando...</div>;

	return (
		<div className="home">
			<h2>Películas Populares</h2>
			<div className="movies-grid">
				{movies.map(movie => (
					<MovieCard key={movie.id} item={movie} onLike={handleLike} />
				))}
			</div>
		</div>
	);
};

export default Home;
