import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt } from 'react-icons/fa';
import styles from './TheatreList.module.css';

const TheatreList = ({ shows }) => {
    const navigate = useNavigate();

    // Group shows by Theatre
    const theatres = shows.reduce((acc, show) => {
        const theatreName = show.theatre_name;
        if (!acc[theatreName]) {
            acc[theatreName] = {
                name: theatreName,
                location: show.location,
                shows: []
            };
        }
        acc[theatreName].shows.push(show);
        return acc;
    }, {});

    return (
        <div className={styles.container}>
            {Object.values(theatres).map((theatre) => (
                <div key={theatre.name} className={styles.theatreCard}>
                    <div className={styles.header}>
                        <div>
                            <h3 className={styles.name}>{theatre.name}</h3>
                            <div className={styles.location}>
                                <FaMapMarkerAlt /> {theatre.location}
                            </div>
                        </div>
                    </div>

                    <div className={styles.timings}>
                        {theatre.shows.map((show) => (
                            <button
                                key={show.showId}
                                className={styles.timeBtn}
                                onClick={() => navigate(`/book/${show.showId}`, {
                                    state: {
                                        price: show.price,
                                        theatreName: theatre.name,
                                        showTime: show.show_time
                                    }
                                })}
                            >
                                <div>{new Date(show.show_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                <div className={styles.price}>₹{show.price}</div>
                            </button>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TheatreList;
