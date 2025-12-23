const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/booking.controller");
const auth = require("../middleware/auth.middleware");

router.post("/confirm", auth, bookingController.confirmBooking);
router.get("/my", auth, bookingController.getMyBookings);

module.exports = router;
