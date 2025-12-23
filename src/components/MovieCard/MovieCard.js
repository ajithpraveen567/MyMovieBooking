import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './MovieCard.module.css';

const MovieCard = ({ movie }) => {
    const navigate = useNavigate();

    return (
        <div
            className={styles.card}
            onClick={() => navigate(`/shows?movie_code=${movie.movie_code}`)}
        >
            <div className={styles.posterContainer}>
                <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className={styles.poster}
                />
            </div>
            <div className={styles.details}>
                <h3 className={styles.title}>{movie.title}</h3>
                <p className={styles.genre}>{movie.genre}</p>
            </div>
        </div>
    );
};

export default MovieCard;
