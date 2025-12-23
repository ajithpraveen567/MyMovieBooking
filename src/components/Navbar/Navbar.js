import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './Navbar.module.css';
import { FaMapMarkerAlt } from 'react-icons/fa';

const Navbar = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    return (
        <nav className={styles.navbar}>
            <div className={styles.logo} onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                Movie<span>Booking</span>
            </div>

            <div className={styles.actions}>
                <button className={styles.citySelect}>
                    <FaMapMarkerAlt />
                    Mumbai
                </button>

                <div className={styles.userMenu}>
                    {user && (
                        <>
                            <button onClick={() => navigate('/tickets')} className={styles.citySelect}>
                                My Tickets
                            </button>
                            <button onClick={logout} className={styles.logoutBtn}>
                                Logout
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
