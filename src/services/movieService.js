import api from './api';

export const getShows = async (movieCode) => {
    try {
        const response = await api.get(`/shows?movie_code=${movieCode}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getSeats = async (showId) => {
    try {
        const response = await api.get(`/seats/${showId}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};
