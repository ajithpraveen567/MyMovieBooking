import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getSocket } from '../../services/socket';
import { getSeats } from '../../services/movieService';
import SeatLayout from '../../components/SeatLayout/SeatLayout';
import styles from './SeatSelection.module.css';

const SeatSelection = () => {
    const { showId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const { price = 250, theatreName, showTime } = location.state || {};
    const { user } = useAuth();

    const [seats, setSeats] = useState([]);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [loading, setLoading] = useState(true);
    const socketRef = useRef(null);

    useEffect(() => {
        socketRef.current = getSocket();

        const fetchSeats = async () => {
            try {
                const data = await getSeats(showId);
                setSeats(data);
                setLoading(false);
            } catch (err) {
                console.error("Failed to load seats", err);
                setLoading(false);
            }
        };

        fetchSeats();

        // Listen for socket events
        // Now supporting 'seat-held' (yellow/locked) and 'seat-released' (available)

        socketRef.current.on('seat-held', ({ seatId, holder }) => {
            setSeats(prevSeats => prevSeats.map(seat =>
                seat.id === seatId ? { ...seat, status: 'LOCKED' } : seat
            ));
        });

        socketRef.current.on('seat-released', ({ seatId }) => {
            setSeats(prevSeats => prevSeats.map(seat =>
                seat.id === seatId ? { ...seat, status: 'AVAILABLE' } : seat
            ));
        });

        // Also support legacy 'seat-locked' if still used
        socketRef.current.on('seat-locked', ({ seatId }) => {
            setSeats(prevSeats => prevSeats.map(seat =>
                seat.id === seatId ? { ...seat, status: 'LOCKED' } : seat
            ));
        });

        return () => {
            if (socketRef.current) {
                socketRef.current.off('seat-held');
                socketRef.current.off('seat-released');
                socketRef.current.off('seat-locked');
            }
        };
    }, [showId]);

    const handleSeatClick = (seat) => {
        if (seat.status === 'LOCKED' || seat.status === 'BOOKED') return;

        const seatId = seat.id;

        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(prev => prev.filter(id => id !== seatId));
            // Optional: Emit release if we were holding it instantly? 
            // Valid strategy: instant hold on click, release on unclick
            // socketRef.current.emit('cancel-hold', { showId, seatId }); 
        } else {
            if (selectedSeats.length >= 10) {
                alert("You can only select up to 10 seats");
                return;
            }
            setSelectedSeats(prev => [...prev, seatId]);
            // Client-side selection only. Hold happens on "Hold & Confirm" button.
        }
    };

    const handleBooking = () => {
        navigate('/booking/confirm', {
            state: {
                showId,
                selectedSeats,
                totalPrice: selectedSeats.length * price,
                price,
                theatreName,
                showTime
            }
        });
    };

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div className={styles.movieInfo}>
                    <h2>Select Seats</h2>
                    <p>{theatreName ? `${theatreName} | ` : ''}{showTime ? new Date(showTime).toLocaleString() : ''}</p>
                </div>
            </div>

            {loading ? (
                <div className="text-center mt-4">Loading Layout...</div>
            ) : (
                <SeatLayout
                    seats={seats}
                    selectedSeats={selectedSeats}
                    onSeatClick={handleSeatClick}
                />
            )}

            {selectedSeats.length > 0 && (
                <div className={styles.footer}>
                    <div className={styles.footerContent}>
                        <div>
                            <div className="text-muted">Total Price</div>
                            <h2>₹{selectedSeats.length * price}</h2>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button
                                className={styles.payBtn}
                                style={{ background: 'transparent', border: '1px solid var(--color-primary)', color: 'var(--color-primary)' }}
                                onClick={handleBooking} // Navigate to confirm (Auto-Hold)
                            >
                                Hold & Confirm
                            </button>
                            <button className={styles.payBtn} onClick={handleBooking}>
                                Pay ₹{selectedSeats.length * price}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SeatSelection;
