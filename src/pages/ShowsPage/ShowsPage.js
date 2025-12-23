import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import TheatreList from '../../components/TheatreList/TheatreList';
import { getShows } from '../../services/movieService';
import styles from './ShowsPage.module.css';

const ShowsPage = () => {
    const [searchParams] = useSearchParams();
    const movieCode = searchParams.get('movie_code');
    const [shows, setShows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchShows = async () => {
            try {
                setLoading(true);
                setError('');

                if (!movieCode) {
                    setError('No movie selected');
                    return;
                }

                const data = await getShows(movieCode);
                setShows(data);
            } catch (err) {
                console.error("Failed to fetch shows", err);
                setError('Failed to load shows. The backend might be down or data is missing.');
            } finally {
                setLoading(false);
            }
        };

        fetchShows();
    }, [movieCode]);

    return (
        <div className={styles.page}>
            <Navbar />

            <div className={styles.header}>
                <div className="container">
                    <h1 className={styles.movieTitle}>{movieCode}</h1>
                    <div className={styles.tags}>
                        <span className={styles.tag}>2D/3D</span>
                        <span className={styles.tag}>English/Hindi</span>
                    </div>
                </div>
            </div>

            <div className={styles.filterBar}>
                <div className="container">
                    <div className={styles.dateSelector}>
                        <button className={`${styles.dateItem} ${styles.active}`}>
                            <div>Today</div>
                        </button>
                        <button className={styles.dateItem}>
                            <div>Tom</div>
                        </button>
                    </div>
                </div>
            </div>

            <div className="container">
                {loading ? (
                    <div className="text-center mt-4">Loading Shows...</div>
                ) : error ? (
                    <div className="text-center mt-4" style={{ color: 'var(--color-error)' }}>{error}</div>
                ) : shows.length === 0 ? (
                    <div className="text-center mt-4">No shows found for this movie.</div>
                ) : (
                    <TheatreList shows={shows} />
                )}
            </div>
        </div>
    );
};

export default ShowsPage;
