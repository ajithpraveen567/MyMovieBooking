const Booking = require("../models/Booking");
const Seat = require("../models/Seat");
const sequelize = require("../config/db");
const Show = require("../models/Show");
const Movie = require("../models/Movie");

exports.confirmBooking = async (req, res) => {
  const t = await sequelize.transaction();

  try {
    const { seatIds, showId } = req.body;
    const userId = req.userId;

    if (!seatIds || !Array.isArray(seatIds) || seatIds.length === 0) {
      await t.rollback();
      return res.status(400).json({ message: "Invalid seat selection" });
    }

    // Check if seats are already BOOKED
    const existingBookings = await Seat.findAll({
      where: {
        id: seatIds,
        status: 'BOOKED'
      },
      transaction: t
    });

    if (existingBookings.length > 0) {
      await t.rollback();
      return res.status(400).json({ message: "One or more seats are already booked" });
    }

    // Update Seat Status
    await Seat.update(
      { status: "BOOKED" },
      { where: { id: seatIds }, transaction: t }
    );

    // Create Booking Records
    const bookings = await Promise.all(seatIds.map(async (seatId) => {
      return Booking.create({
        UserId: userId,
        ShowId: showId,
        SeatId: seatId,
        totalAmount: 250,
        paymentStatus: "SUCCESS"
      }, { transaction: t });
    }));

    await t.commit();
    res.json({ message: "Booking confirmed", bookings });
  } catch (error) {
    if (t) await t.rollback();
    console.error("Booking Error", error);
    res.status(500).json({ message: "Booking Failed" });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { UserId: req.userId },
      include: [
        { model: Seat },
        {
          model: Show,
          include: [Movie]
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    // Map to frontend expected format
    const response = bookings.map(b => ({
      bookingId: b.id,
      movie_name: b.Show?.Movie?.title || "Unknown Movie",
      theatre_name: b.Show?.screen || "PVR Cinemas", // Using screen as theatre name proxy
      show_time: b.Show?.showTime,
      seat_numbers: b.Seat?.seatNumber, // Assuming seat number is mapped
      amount: b.totalAmount
    }));

    res.json(response);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};
