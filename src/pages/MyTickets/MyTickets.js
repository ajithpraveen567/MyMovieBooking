import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import { getMyBookings } from '../../services/bookingService';
import styles from './MyTickets.module.css';

const MyTickets = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const data = await getMyBookings();
                setBookings(data);
            } catch (err) {
                // Fallback for demo if backend not ready with this endpoint
                console.error(err);
                // Mock data if failure (just for user experience in demo if backend strictly fails)
                // But prompt says MySQL backend exists. I will trust it.
                setError('Failed to load tickets.');
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    return (
        <div className={styles.page}>
            <Navbar />
            <div className="container">
                <h1 className={styles.title}>My Tickets</h1>

                {loading ? (
                    <div className="text-center">Loading...</div>
                ) : error ? (
                    <div className="text-center text-error">{error}</div>
                ) : bookings.length === 0 ? (
                    <div className="text-center">No bookings found.</div>
                ) : (
                    <div className={styles.ticketsGrid}>
                        {bookings.map(booking => (
                            <div key={booking.bookingId} className={styles.ticket}>
                                <div className={styles.ticketLeft}>
                                    <div>
                                        <div className={styles.movieName}>{booking.movie_name || 'Movie Title'}</div>
                                        <div className={styles.theatre}>{booking.theatre_name || 'Cinema Hall'}</div>
                                    </div>
                                    <div>
                                        <div className={styles.details}>
                                            <span>{new Date(booking.show_time).toLocaleDateString()}</span>
                                            <span>{new Date(booking.show_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                        <div className={styles.seats}>
                                            Score: {booking.seat_numbers}
                                        </div>
                                    </div>
                                </div>
                                <div className={styles.ticketRight}>
                                    <div className={styles.qrCode} style={{ background: `url(https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${booking.bookingId}) center/cover` }}></div>
                                    <div className={styles.orderId}>ID: {booking.bookingId}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyTickets;
