import api from './api';

export const confirmBooking = async ({ seatIds, showId }) => {
    try {
        const response = await api.post('/booking/confirm', {
            seatIds, // Array of IDs
            showId
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getMyBookings = async () => {
    try {
        const response = await api.get('/booking/my');
        return response.data;
    } catch (error) {
        throw error;
    }
};
