const Movie = require("../models/Movie");
const Show = require("../models/Show");
const Seat = require("../models/Seat");
const { Op } = require("sequelize");

exports.getShows = async (req, res) => {
    try {
        const { movie_code } = req.query; // Expecting "OPPENHEIMER" etc.
        // Frontend mock sends "OPPENHEIMER", "BARBIE"
        // Backend Movie has "title". Mapping needed or fuzzy search.
        // Let's assume we store "Oppenheimer" in title and we search by it.

        if (!movie_code) return res.status(400).json({ message: "Movie code required" });

        // Simple mapping or case insensitive search
        const movie = await Movie.findOne({
            where: {
                // In a real app we might have a strict code, but here let's match title roughly
                title: { [Op.like]: `%${movie_code}%` }
            }
        });

        if (!movie) {
            return res.status(404).json({ message: "Movie not found" });
        }

        const shows = await Show.findAll({
            where: { MovieId: movie.id },
            include: [Movie],
            order: [['showTime', 'ASC']]
        });

        // Format for frontend
        const response = shows.map(show => ({
            showId: show.id,
            theatre_name: "PVR Cinemas", // Hardcoded/Mocked if not in DB schema
            location: "Mumbai",
            show_time: show.showTime,
            price: 250, // Hardcoded if not in DB
            movie_name: movie.title
        }));

        res.json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

exports.getSeats = async (req, res) => {
    try {
        const { showId } = req.params;
        const seats = await Seat.findAll({
            where: { ShowId: showId }
        });
        res.json(seats);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};
