import React, { useState } from 'react';
import './MovieCards.css';

const MovieCard = ({ item = {}, onLike = () => {}, onComment = () => {} }) => {
  // Estado local para mostrar/ocultar comentarios
  const [showComments] = useState(false);
  const [commentText, setCommentText] = useState('');


  // Función para manejar envío de comentarios
  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (commentText.trim()) {
      onComment(item.id, commentText);
      setCommentText('');
    }
  };


  return (
    <div className="movie-card">
      {/* Imagen de la película/serie */}
      <img 
        src={item.poster_path 
          ? `https://image.tmdb.org/t/p/w300${item.poster_path}`
          : '/placeholder-image.jpg'
        } 
        alt={item.title || item.name}
        className="movie-poster"
      />
      
      {/* Información y acciones */}
      <div className="movie-info">
        <h3>{item.title || item.name}</h3>
        <p className="overview">{(item.overview || '').substring(0, 150)}{(item.overview || '').length > 150 ? '...' : ''}</p>
        
        {/* Botones de interacción */}
        <div className="actions">
          <button onClick={() => onLike(item.id)} className={`like-btn ${item.liked ? 'liked' : ''}`}>
            ❤️ {item.likes || 0}
          </button>
        </div>
      </div>

      {showComments && (
        <div className="comments-section">
          <form onSubmit={handleCommentSubmit} className="comment-form">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Escribe un comentario..."
              className="comment-input"
            />
            <button type="submit">Enviar</button>
          </form>
          <div className="comments-list">
            {item.comments?.map((comment, index) => (
              <div key={index} className="comment">
                <p>{comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
