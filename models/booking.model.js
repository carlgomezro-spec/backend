const pool = require("../config/db");

module.exports = {
    getAllBookings: () =>
        pool.query(`
            SELECT b.*, u.name AS user_name, t.name AS tattoo_name
            FROM booking b
            JOIN users u ON b.id_user = u.id_user
            JOIN tattoos t ON b.id_tattoo = t.id_tattoo
        `),

    getBookingById: (id_booking) =>
        pool.query("SELECT * FROM booking WHERE id_booking = $1", [id_booking]),

    createBooking: ({ id_user, id_tattoo, date_booking, hour_booking }) =>
        pool.query(
            `INSERT INTO booking (id_user, id_tattoo, date_booking, hour_booking)
             VALUES ($1,$2,$3,$4) RETURNING *`,
            [id_user, id_tattoo, date_booking, hour_booking]
        ),

    deleteBooking: (id_booking) =>
        pool.query("DELETE FROM booking WHERE id_booking = $1", [id_booking]),
};
