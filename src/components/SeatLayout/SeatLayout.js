import React from 'react';
import clsx from 'clsx';
import styles from './SeatLayout.module.css';

const SeatLayout = ({ seats, selectedSeats, onSeatClick }) => {
    // Organize seats into rows
    const rows = seats.reduce((acc, seat) => {
        const rowLabel = seat.seatNumber.charAt(0);
        if (!acc[rowLabel]) {
            acc[rowLabel] = [];
        }
        acc[rowLabel].push(seat);
        return acc;
    }, {});

    const sortedRowKeys = Object.keys(rows).sort();

    return (
        <div className={styles.container}>
            <div className={styles.screen}></div>

            <div className={styles.seatsGrid}>
                {sortedRowKeys.map(rowLabel => (
                    <div key={rowLabel} className={styles.rowContainer}>
                        <div className={styles.rowLabel}>{rowLabel}</div>
                        <div className={styles.row}>
                            {rows[rowLabel].sort((a, b) => {
                                const numA = parseInt(a.seatNumber.slice(1));
                                const numB = parseInt(b.seatNumber.slice(1));
                                return numA - numB;
                            }).map(seat => {
                                // Use seat.id from backend (primary key)
                                const isSelected = selectedSeats.includes(seat.id);
                                const isBooked = seat.status === 'BOOKED';
                                const isLocked = seat.status === 'LOCKED';

                                return (
                                    <div
                                        key={seat.id}
                                        className={clsx(styles.seat, {
                                            [styles.selected]: isSelected,
                                            [styles.booked]: isBooked,
                                            [styles.locked]: isLocked
                                        })}
                                        onClick={() => !isBooked && !isLocked && onSeatClick(seat)}
                                    >
                                        <span className={styles.seatNum}>{seat.seatNumber.slice(1)}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            <div className={styles.legend}>
                <div className={styles.legendItem}>
                    <div className={`${styles.dot} ${styles.dotAvailable}`}></div>
                    Available
                </div>
                <div className={styles.legendItem}>
                    <div className={`${styles.dot} ${styles.dotSelected}`}></div>
                    Selected
                </div>
                <div className={styles.legendItem}>
                    <div className={`${styles.dot} ${styles.dotBooked}`}></div>
                    Sold
                </div>
            </div>
        </div>
    );
};

export default SeatLayout;
