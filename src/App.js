import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthPage from './pages/AuthPage/AuthPage';
import HomePage from './pages/HomePage/HomePage';
import ShowsPage from './pages/ShowsPage/ShowsPage';
import SeatSelection from './pages/SeatSelection/SeatSelection';
import BookingConfirmation from './pages/BookingConfirmation/BookingConfirmation';
import MyTickets from './pages/MyTickets/MyTickets';
import styles from './App.module.css';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return user ? children : <Navigate to="/auth" />;
};

function App() {
  return (
    <AuthProvider>
      <div className={styles.app}>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/" element={
            <PrivateRoute>
              <HomePage />
            </PrivateRoute>
          } />
          <Route path="/shows" element={
            <PrivateRoute>
              <ShowsPage />
            </PrivateRoute>
          } />
          <Route path="/book/:showId" element={
            <PrivateRoute>
              <SeatSelection />
            </PrivateRoute>
          } />
          <Route path="/booking/confirm" element={
            <PrivateRoute>
              <BookingConfirmation />
            </PrivateRoute>
          } />
          <Route path="/tickets" element={
            <PrivateRoute>
              <MyTickets />
            </PrivateRoute>
          } />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;
