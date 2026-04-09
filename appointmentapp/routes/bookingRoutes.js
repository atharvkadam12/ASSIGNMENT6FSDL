const express = require("express");
const router = express.Router();
const Booking = require("../models/booking");

// Create booking
router.post("/", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.json({ message: "Booking successful" });
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get all bookings (Admin)
router.get("/", async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
});

// Delete booking
router.delete("/:id", async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;