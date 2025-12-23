const express = require("express");
const router = express.Router();
const showController = require("../controllers/show.controller");

router.get("/shows", showController.getShows);
router.get("/seats/:showId", showController.getSeats);

module.exports = router;
