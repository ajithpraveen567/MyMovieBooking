import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { confirmBooking } from '../../services/bookingService';
import { getSocket } from '../../services/socket';
import { useAuth } from '../../context/AuthContext';
import styles from './BookingConfirmation.module.css';

const BookingConfirmation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showId, selectedSeats, totalPrice, theatreName, showTime } = location.state || {}; // selectedSeats is array of IDs

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [timeLeft, setTimeLeft] = useState(180); // 3 minutes in seconds
    const socketRef = useRef(null);

    // Protect route
    if (!showId) {
        // Return null or redirect implies effect handling, but plain return works
    }

    useEffect(() => {
        if (!showId) return;

        socketRef.current = getSocket();

        // Timer Logic
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    alert("Hold expired! Redirecting to seat selection.");
                    navigate(-1); // Go back
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        // Initial Hold Emission (if not done in previous page, OR refresh it here)
        // Ideally we emit 'hold-seat' for each seat here to ensure they are held
        if (user && selectedSeats) {
            selectedSeats.forEach(seatId => {
                socketRef.current.emit('hold-seat', { showId, seatId, userId: user.token });
                // Using token as ID proxy for now, ideally decode it
            });
        }

        // Listen for hold errors (Conflict)
        socketRef.current.on('seat-error', ({ message }) => {
            alert(`Booking Conflict: ${message}`);
            navigate(-1); // Go back to selection
        });

        return () => {
            clearInterval(timer);
            socketRef.current.off('seat-error');
        };
    }, [showId, selectedSeats, navigate, user]);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const handleConfirm = async () => {
        setLoading(true);
        setError('');
        try {
            await confirmBooking({ showId, seatIds: selectedSeats });
            navigate('/tickets');
        } catch (err) {
            console.error("Booking Failed", err);
            setError(err.response?.data?.message || 'Booking Failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleCancelHold = () => {
        // Release seats
        selectedSeats.forEach(seatId => {
            socketRef.current.emit('cancel-hold', { showId, seatId });
        });
        navigate(-1); // Go back
    };

    if (!showId) return <div className="text-center mt-4">Invalid Session</div>;

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.headerRow}>
                    <h1 className={styles.title}>Confirm Booking</h1>
                    <div className={styles.timer} style={{ color: timeLeft < 60 ? 'red' : 'var(--color-success)' }}>
                        Time Left: {formatTime(timeLeft)}
                    </div>
                </div>

                <div className={styles.summary}>
                    <div className={styles.row}>
                        <span className={styles.label}>Theatre</span>
                        <span className={styles.value}>{theatreName}</span>
                    </div>
                    <div className={styles.row}>
                        <span className={styles.label}>Date & Time</span>
                        <span className={styles.value}>{new Date(showTime).toLocaleString()}</span>
                    </div>
                    <div className={styles.row}>
                        <span className={styles.label}>Seats ({selectedSeats.length})</span>
                        <span className={styles.value}>
                            {selectedSeats.length} Seats Locked
                        </span>
                    </div>
                    <div className={styles.totalRow}>
                        <span>Total Amount</span>
                        <span>₹{totalPrice}</span>
                    </div>
                </div>

                {error && <div className={styles.error}>{error}</div>}

                <div className={styles.actions}>
                    <button
                        className={styles.cancelBtn}
                        onClick={handleCancelHold}
                        disabled={loading}
                    >
                        Cancel Hold
                    </button>
                    <button
                        className={styles.confirmBtn}
                        onClick={handleConfirm}
                        disabled={loading}
                    >
                        {loading ? 'Processing...' : 'Pay & Confirm'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookingConfirmation;
