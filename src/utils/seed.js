const sequelize = require("../config/db");
const Movie = require("../models/Movie");
const Show = require("../models/Show");
const Seat = require("../models/Seat");

const seed = async () => {
    try {
        await sequelize.query("SET FOREIGN_KEY_CHECKS = 0", { raw: true });
        await sequelize.sync({ force: true });
        await sequelize.query("SET FOREIGN_KEY_CHECKS = 1", { raw: true });

        console.log("Database wiped and synced.");

        const movies = [
            { title: "Oppenheimer", poster: "https://placehold.co/400x600/black/white?text=Oppenheimer" },
            { title: "Barbie", poster: "https://placehold.co/400x600/pink/white?text=Barbie" },
            { title: "Mission Impossible 7", poster: "https://placehold.co/400x600/333/white?text=MI7" },
            { title: "Spider-Man", poster: "https://placehold.co/400x600/red/white?text=Spider-Man" }
        ];

        const movieInstances = await Movie.bulkCreate(movies.map(m => ({
            title: m.title,
            language: "English",
            duration: 120,
            posterUrl: m.poster
        })));

        // Create Shows for ALL movies (Today & Tomorrow)
        for (const movie of movieInstances) {
            // Today Show
            const showToday = await Show.create({
                showTime: new Date(new Date().setHours(18, 0, 0, 0)),
                screen: "Screen 1",
                MovieId: movie.id
            });

            // Tomorrow Show
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            tomorrow.setHours(20, 0, 0, 0);

            const showTom = await Show.create({
                showTime: tomorrow,
                screen: "Screen 2",
                MovieId: movie.id
            });

            // Seed Seats for shows
            const createSeats = async (showId) => {
                const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
                const cols = 10;
                const seatsData = [];
                for (const row of rows) {
                    for (let i = 1; i <= cols; i++) {
                        seatsData.push({
                            seatNumber: `${row}${i}`,
                            status: 'AVAILABLE',
                            ShowId: showId
                        });
                    }
                }
                // Randomly book a few
                seatsData[2].status = 'BOOKED';
                seatsData[15].status = 'BOOKED';

                await Seat.bulkCreate(seatsData);
            };

            await createSeats(showToday.id);
            await createSeats(showTom.id);
        }

        console.log("Seeding complete!");
        process.exit();
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
};

seed();
