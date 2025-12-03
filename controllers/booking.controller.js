const Booking = require("../models/booking.model");

exports.getBookings = async (req, res) => {
    try {
        const result = await Booking.getAllBookings();
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createBooking = async (req, res) => {
    try {
        const result = await Booking.createBooking(req.body);
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
