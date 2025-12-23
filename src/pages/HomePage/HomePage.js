import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import MovieCard from '../../components/MovieCard/MovieCard';
import styles from './HomePage.module.css';

// Mock Data
const MOVIES = [
    {
        id: 1,
        title: 'Oppenheimer',
        genre: 'Biography/Drama',
        posterUrl: 'https://placehold.co/400x600/000000/FFFFFF?text=Oppenheimer',
        movie_code: 'OPPENHEIMER'
    },
    {
        id: 2,
        title: 'Barbie',
        genre: 'Comedy/Fantasy',
        posterUrl: 'https://placehold.co/400x600/FF69B4/FFFFFF?text=Barbie',
        movie_code: 'BARBIE'
    },
    {
        id: 3,
        title: 'Mission Impossible',
        genre: 'Action/Thriller',
        posterUrl: 'https://placehold.co/400x600/333333/FFFFFF?text=Mission+Impossible',
        movie_code: 'MI7'
    },
    {
        id: 4,
        title: 'Spider-Man: Across the Spider-Verse',
        genre: 'Animation/Action',
        posterUrl: 'https://placehold.co/400x600/CC0000/FFFFFF?text=Spider-Man',
        movie_code: 'SPIDERMAN'
    }
];

const HomePage = () => {
    return (
        <div className={styles.page}>
            <Navbar />
            <div className="container">
                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Recommended Movies</h2>
                    </div>
                    <div className={styles.grid}>
                        {MOVIES.map(movie => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
